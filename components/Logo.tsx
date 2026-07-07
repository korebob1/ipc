import Image from "next/image";

type Props = {
  variant?: "dark" | "light";
  withWordmark?: boolean;
  size?: number; // 마크 픽셀 크기
  className?: string;
};

// CI 로고: 심볼(마크) + IPC 워드마크. 마크는 배경 투명 PNG.
export default function Logo({
  variant = "dark",
  withWordmark = true,
  size = 40,
  className = "",
}: Props) {
  const text = variant === "light" ? "text-white" : "text-foreground";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/logo-mark.png"
        alt="IPC 아이피씨 로고"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="object-contain"
        priority
      />
      {withWordmark && (
        <span
          className={`text-xl font-black tracking-tight ${text}`}
          style={{ letterSpacing: "-0.03em" }}
        >
          IPC
        </span>
      )}
    </span>
  );
}
