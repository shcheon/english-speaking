/**
 * 학습 콘텐츠 seed SQL 생성기 (v3.0.0)
 *
 * content/ 의 원본(단어 72 · 패턴 45 · 300문장 · OPIc 21 · 튜토리얼 490세트)을
 * `es_content_items` 표에 넣는 SQL 로 만든다.
 *
 *   node scripts/build-seed-sql.mjs        (Node 20, 저장소 루트에서)
 *
 * 결과 (Supabase SQL Editor 에서 번호 순서대로 실행)
 *   supabase/seed_content_1.sql   단어·패턴·300문장·OPIc 21 + 관광 10·느낌 3 레슨
 *   supabase/seed_content_2.sql   OPIc 레슨 1~18
 *   supabase/seed_content_3.sql   OPIc 레슨 19~36
 *   supabase/seed_content_private.sql  노래 1곡 — 저작권 콘텐츠라 저장소에는 올리지 않는다
 *
 * 한 파일이 너무 커서 SQL Editor 가 받지 못하는 일이 없도록 3개로 나눈다.
 * 모두 `on conflict (id) do update` 라서 몇 번을 실행해도 같은 결과가 된다.
 */
import { build } from 'esbuild';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BUNDLE = path.join(ROOT, 'tmp/content-rows.mjs');

mkdirSync(path.join(ROOT, 'tmp'), { recursive: true });
await build({
  entryPoints: [path.join(ROOT, 'content/rows.ts')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: BUNDLE,
  logLevel: 'error',
});

const mod = await import(pathToFileURL(BUNDLE).href + '?v=' + Date.now());
const rows = mod.buildContentRows();

/** SQL 문자열 리터럴 — 작은따옴표는 두 번 써서 이스케이프한다 */
function lit(value) {
  if (value === null || value === undefined) return 'null';
  return "'" + String(value).replace(/'/g, "''") + "'";
}

/** jsonb 는 $es$ … $es$ 달러 인용으로 넣는다 (긴 따옴표 이스케이프를 피한다) */
function jsonb(value) {
  const text = JSON.stringify(value);
  if (text.indexOf('$es$') >= 0) throw new Error('payload 에 $es$ 가 들어 있습니다');
  return '$es$' + text + '$es$::jsonb';
}

function toSql(list, title, note) {
  const head = `-- ============================================================================
--  영어스피킹 v3.0.0 — 학습 콘텐츠 seed (${title})
--
--  실행 순서: content_schema.sql → seed_content_1.sql → seed_content_2.sql
--             → seed_content_3.sql → seed_content_private.sql(노래)
--  Supabase Dashboard → SQL Editor → New query → 이 파일 내용 전체를 붙여 넣고 RUN
--  다시 실행해도 안전합니다 — on conflict (id) do update
--  ${note}
-- ============================================================================

begin;

insert into public.es_content_items
  (id, kind, mode, category, title, payload, is_private, sort_order)
values
`;
  const lines = list.map(
    (row) =>
      `  (${lit(row.id)}, ${lit(row.kind)}, ${lit(row.mode)}, ${lit(row.category)}, ${lit(
        row.title,
      )}, ${jsonb(row.payload)}, ${row.is_private ? 'true' : 'false'}, ${row.sort_order})`,
  );
  const tail = `
on conflict (id) do update set
  kind       = excluded.kind,
  mode       = excluded.mode,
  category   = excluded.category,
  title      = excluded.title,
  payload    = excluded.payload,
  is_private = excluded.is_private,
  sort_order = excluded.sort_order,
  updated_at = now();

commit;
`;
  return head + lines.join(',\n') + tail;
}

const lessons = rows.filter((row) => row.kind === 'lesson' && !row.is_private);
const opicLessons = lessons.filter((row) => row.mode === 'opic');

const parts = [
  {
    file: 'supabase/seed_content_1.sql',
    title: '단어·패턴·300문장·OPIc 21 · 관광 10 · 느낌 3',
    note: `행 ${0}개`,
    rows: rows.filter(
      (row) =>
        !row.is_private && (row.kind !== 'lesson' || row.mode === 'tour' || row.mode === 'feel'),
    ),
  },
  {
    file: 'supabase/seed_content_2.sql',
    title: 'OPIc 레슨 1~18',
    note: '행 18개',
    rows: opicLessons.slice(0, 18),
  },
  {
    file: 'supabase/seed_content_3.sql',
    title: 'OPIc 레슨 19~36',
    note: '행 18개',
    rows: opicLessons.slice(18),
  },
  {
    file: 'supabase/seed_content_4.sql',
    title: 'v3.5.0 — 영화 · 애니메이션 · 동화 레슨',
    note: '새로 생긴 세 모드의 장면 레슨입니다 (v3.5.0 부터)',
    rows: rows.filter(
      (row) =>
        !row.is_private &&
        row.kind === 'lesson' &&
        ['movie', 'anime', 'fairytale'].indexOf(String(row.mode)) >= 0,
    ),
  },
  {
    file: 'supabase/seed_content_private.sql',
    title: '노래 1곡 — 등록된 계정만',
    note: '저작권 콘텐츠라 저장소에는 올리지 않습니다 (DB 에만)',
    rows: rows.filter((row) => row.is_private),
  },
];

/* 시험(tools/mini-english-dom-run.cjs)이 api/content 응답을 흉내 낼 때 쓰는 행 목록 */
writeFileSync(
  path.join(ROOT, 'tmp/content-rows.json'),
  JSON.stringify(rows.filter((row) => !row.is_private)),
);

/*
 * v3.3.0 — 단어·패턴·상황 질문만 빠르게 덮어쓰는 파일.
 * 레슨(50행, 1MB 남짓)은 그대로 두고 가벼운 4행만 다시 올리고 싶을 때 쓴다.
 * seed_content_1~3 과 같은 on conflict (id) do update 라 몇 번을 실행해도 된다.
 */
const quickRows = rows.filter((row) => !row.is_private && row.kind !== 'lesson' && row.kind !== 'lesson_variants');
const quickSql = toSql(
  quickRows,
  'v3.3.0 빠른 갱신 — 단어 ' + (quickRows.find((row) => row.kind === 'words')?.payload?.items?.length ?? 0) +
    ' · 문장 패턴 ' + (quickRows.find((row) => row.kind === 'patterns')?.payload?.items?.length ?? 0) +
    ' · 상황 질문',
  '레슨은 건드리지 않는다. Supabase SQL Editor 에 이 파일만 붙여 넣고 RUN 하면 단어·패턴·상황이 바로 갱신된다.',
);
writeFileSync(path.join(ROOT, 'supabase/seed_v330_expand.sql'), quickSql);

/*
 * v3.5.0 — 이미 DB 가 있는 사람이 "이 파일만" 붙여 넣으면 되는 증분 파일.
 *   · 보강 '다른 대화' 행 3개(관광·느낌·OPIc)
 *   · 새 모드(영화·애니메이션·동화) 레슨 16개
 * 기존 레슨(관광·느낌·OPIc·노래)의 payload 는 건드리지 않는다.
 */
const v350Rows = rows.filter(
  (row) =>
    !row.is_private &&
    (row.kind === 'lesson_variants' ||
      (row.kind === 'lesson' && ['movie', 'anime', 'fairytale'].indexOf(String(row.mode)) >= 0)),
);
const v350Sql = toSql(
  v350Rows,
  'v3.5.0 튜토리얼 — 보강 대화 세트 · 영화 · 애니메이션 · 동화',
  '이 파일만 붙여 넣으면 새 모드와 보강 대화가 바로 DB 에 들어간다. 기존 레슨 본문은 그대로 둔다.',
);
writeFileSync(path.join(ROOT, 'supabase/seed_v350_tutorials.sql'), v350Sql);

let report = '';
parts.forEach((part) => {
  const out = path.join(ROOT, part.file);
  const sql = toSql(part.rows, part.title, '');
  writeFileSync(out, sql);
  report += `${part.file.padEnd(34)} ${String(part.rows.length).padStart(3)}행  ${Math.round(
    statSync(out).size / 1024,
  )}KB\n`;
});
console.log(report);
