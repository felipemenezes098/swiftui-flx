import { cn } from "@/lib/utils"

const digits = ["4", "8", "2", "", "", ""]
const focusedIndex = 3

export function CodeMock() {
  return (
    <div className="flex w-full max-w-[15rem] flex-col gap-3 rounded-[var(--radius)] border border-border bg-card p-3.5 shadow-sm">
      <div>
        <p className="text-[12px] font-semibold text-foreground">
          Check your email
        </p>
        <p className="text-[9px] text-muted-foreground">
          Enter the 6-digit code we sent you.
        </p>
      </div>
      <div className="flex gap-1.5">
        {digits.map((digit, index) => (
          <span
            key={index}
            className={cn(
              "flex h-8 flex-1 items-center justify-center rounded-[calc(var(--radius)*0.6)] border bg-background text-[13px] font-semibold text-foreground tabular-nums",
              index === focusedIndex && "border-ring ring-1 ring-ring",
              index !== focusedIndex && "border-input"
            )}
          >
            {digit}
          </span>
        ))}
      </div>
      <p className="text-[9px] text-muted-foreground">
        Didn&apos;t get it?{" "}
        <span className="font-medium text-foreground">Resend code</span>
      </p>
    </div>
  )
}
