import * as React from "react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type ChatMessageProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** mine sits on the right, theirs on the left. */
  from: "mine" | "theirs"
  /** The sender, for screen readers and as the avatar's letters. */
  name: string
  avatar?: string
  /** Time or status line under the bubble. */
  meta?: React.ReactNode
  children: React.ReactNode
}

/** One message of a chat: avatar, bubble and a line of meta text. The bubble holds text, a list or any content. */
function ChatMessage({ className, from, name, avatar, meta, children, ...props }: ChatMessageProps) {
  const mine = from === "mine"
  return (
    <div data-slot="chat-message" data-from={from} role="group" aria-label={name} className={cn("flex items-end gap-2", mine && "flex-row-reverse", className)} {...props}>
      <Avatar className="size-8"><AvatarImage src={avatar} alt="" /><AvatarFallback className="text-xs">{name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase()}</AvatarFallback></Avatar>
      <div className={cn("flex max-w-[80%] min-w-0 flex-col gap-1", mine && "items-end")}>
        <div className={cn("rounded-2xl px-3.5 py-2 text-sm break-words", mine ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-muted")}>{children}</div>
        {meta && <p className="m-0 px-1 text-xs text-muted-foreground">{meta}</p>}
      </div>
    </div>
  )
}

export { ChatMessage, type ChatMessageProps }
