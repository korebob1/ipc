import Image from "next/image";

type Props = {
  variant?: "dark" | "light";
  withWordmark?: boolean;
  className?: string;
};

// CI 로고: 심볼(마크) + IPC 워드마크
export default function Logo({
  variant = "dark",
  withWordmark = true,
  className = "",
}: Props) {
  const text = variant === "light" ? "text-white" : "text-foreground";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Image
        src="/logo-mark.png"
        alt="IPC 아이피씨 로고"
        width={32}
        height={32}
        className="h-7 w-7 object-contain"
        priority
      />
      {withWordmark && (
        <span className={`text-lg font-black tracking-tight ${text}`}>
          IPC
        </span>
      )}
    </span>
  );
}
