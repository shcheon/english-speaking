interface ToastProps {
  /** 보여 줄 메시지. null 이면 숨김 */
  text: string | null;
}

/** 화면 아래에 1.9초 동안 떠 있는 알림 */
export default function Toast({ text }: ToastProps) {
  return <div className={'toast' + (text ? ' show' : '')}>{text || ''}</div>;
}
