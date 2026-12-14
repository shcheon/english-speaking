import { ALL_ITEMS } from '../lib/generator';
import { getStreak, isDone } from '../lib/storage';

/** 제목과 연속 학습일·마스터 수 배지 */
export default function Header() {
  const streak = getStreak();
  const doneCount = ALL_ITEMS.filter((it) => isDone(it.id)).length;
  return (
    <header className="header">
      <h1 className="title">영어스피킹</h1>
      <div className="streak-pill">
        🔥 {streak}일 · 🏆 {doneCount}/{ALL_ITEMS.length}
      </div>
    </header>
  );
}
