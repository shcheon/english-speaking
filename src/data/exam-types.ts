/** 실전 질문 은행의 한 문항 — q 영어 질문 · k 한국어 뜻 */
export interface ExamQ {
  q: string;
  k: string;
  /** OPIc 상황 id — 배경 설문 답과 맞추는 데 쓴다 (v3.6.10) */
  sit?: string;
}
