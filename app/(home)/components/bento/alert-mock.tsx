import { CheckCircle2 } from "lucide-react"

export function AlertMock() {
  return (
    <div className="flex w-full max-w-[15rem] flex-col items-center gap-3">
      <div className="w-full overflow-hidden rounded-[var(--radius)] border border-border bg-card text-center shadow-sm">
        <div className="flex flex-col gap-1 px-4 py-3.5">
          <p className="text-[12px] font-semibold text-foreground">
            Delete project?
          </p>
          <p className="text-[9px] text-muted-foreground">
            This removes “Marketing Site” and all of its files.
          </p>
        </div>
        <div className="grid grid-cols-2 divide-x divide-border border-t border-border text-[11px]">
          <span className="py-2 font-medium text-foreground">Cancel</span>
          <span className="py-2 font-semibold text-destructive">Delete</span>
        </div>
      </div>
      <span className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[10px] font-medium text-foreground shadow-sm">
        <CheckCircle2 className="size-3.5 fill-primary text-primary-foreground" />
        Changes saved
      </span>
    </div>
  )
}
