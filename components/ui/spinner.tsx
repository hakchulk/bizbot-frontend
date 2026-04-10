import { cn } from "@/lib/utils"
import { Loader2Icon } from "lucide-react"
import { ko } from "@/lib/messages/ko"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon role="status" aria-label={ko.common.status.loading} className={cn("size-4 animate-spin", className)} {...props} />
  )
}

export { Spinner }
