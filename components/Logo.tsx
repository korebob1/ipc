import Image from "next/image";

type Props = {
  // 마크/워드마크 표시 크기(높이) Tailwind 클래스로 제어 (반응형 가능)
  markClass?: string;
  wordmarkClass?: string;
  withWordmark?: boolean;
  className?: string;
};

// CI 로고: 심볼(마크, 투명 PNG) + 한글 워드마크(㈜아이피씨, CI 파일 그대로).
export default function Logo({
  markClass = "h-11 w-11 md:h-[84px] md:w-[84px]",
  wordmarkClass = "h-6 md:h-11",
  withWordmark = true,
  className = "",
}: Props) {
  return (
    <span className={`inline-flex items-center gap-2 md:gap-3 ${className}`}>
      <Image
        src="/logo-mark.png"
        alt="IPC 아이피씨 로고"
        width={512}
        height={512}
        className={`${markClass} object-contain`}
        priority
      />
      {withWordmark && (
        <Image
          src="/wordmark-ko-v2.png"
          alt="주식회사 아이피씨"
          width={1781}
          height={304}
          className={`${wordmarkClass} w-auto object-contain`}
          priority
        />
      )}
    </span>
  );
}
