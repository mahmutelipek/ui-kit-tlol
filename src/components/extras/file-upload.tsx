import * as React from "react"
import { FileIcon, UploadCloudIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type FileUploadProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  files?: File[]
  onFilesChange?: (files: File[]) => void
  /** Same as the `accept` of an input, such as "image/*,.pdf". */
  accept?: string
  multiple?: boolean
  /** Biggest size of one file, in bytes. A bigger file is not added and `onReject` is called. */
  maxSize?: number
  onReject?: (file: File, reason: "size" | "type") => void
  disabled?: boolean
  error?: string
  title?: string
  hint?: string
  browseLabel?: string
  /** Accessible name of a remove button. `{name}` is replaced by the file name. */
  removeLabel?: string
}

const size = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`)

/** Drop files on it or press the button. The list shows the files with a remove button. The files stay in your hands: nothing is uploaded here. */
function FileUpload({ className, files, onFilesChange, accept, multiple, maxSize, onReject, disabled, error, title = "Drop files here", hint, browseLabel = "Browse files", removeLabel = "Remove {name}", ...props }: FileUploadProps) {
  const input = React.useRef<HTMLInputElement>(null)
  const [inner, setInner] = React.useState<File[]>([])
  const [over, setOver] = React.useState(false)
  const current = files ?? inner
  const set = (f: File[]) => { if (files === undefined) setInner(f); onFilesChange?.(f) }
  const accepts = (f: File) => !accept || accept.split(",").some((a) => { const t = a.trim().toLowerCase(); return t.startsWith(".") ? f.name.toLowerCase().endsWith(t) : t.endsWith("/*") ? f.type.startsWith(t.slice(0, -1)) : f.type === t })
  const add = (list: FileList | null) => {
    if (!list) return
    const ok: File[] = []
    for (const f of Array.from(list)) {
      if (!accepts(f)) onReject?.(f, "type")
      else if (maxSize && f.size > maxSize) onReject?.(f, "size")
      else ok.push(f)
    }
    if (ok.length) set(multiple ? [...current, ...ok] : ok.slice(0, 1))
  }
  const id = React.useId()
  return (
    <div data-slot="file-upload" className={cn("flex w-full flex-col gap-3", className)} {...props}>
      <div
        data-over={over || undefined}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!disabled) add(e.dataTransfer.files) }}
        className={cn("flex flex-col items-center gap-2 rounded-lg border border-dashed p-6 text-center transition-colors", over && "border-primary bg-accent", error && "border-destructive", disabled && "opacity-50")}
      >
        <UploadCloudIcon className="size-8 text-muted-foreground" aria-hidden />
        <p className="m-0 text-sm font-medium" id={`${id}-t`}>{title}</p>
        {hint && <p className="m-0 text-xs text-muted-foreground">{hint}</p>}
        <input ref={input} type="file" className="sr-only" tabIndex={-1} aria-hidden accept={accept} multiple={multiple} disabled={disabled} onChange={(e) => { add(e.target.files); e.target.value = "" }} />
        <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => input.current?.click()} aria-describedby={`${id}-t`}>{browseLabel}</Button>
      </div>
      {error && <p role="alert" className="m-0 text-sm text-destructive">{error}</p>}
      {current.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {current.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center gap-3 rounded-md border px-3 py-2 text-sm">
              <FileIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              <span className="min-w-0 flex-1 truncate">{f.name}</span>
              <span className="text-xs text-muted-foreground tabular-nums">{size(f.size)}</span>
              <Button type="button" variant="ghost" size="icon-xs" aria-label={removeLabel.replace("{name}", f.name)} onClick={() => set(current.filter((_, j) => j !== i))}><XIcon /></Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { FileUpload, type FileUploadProps }
