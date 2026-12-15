import React from "react"

import { cn } from "@/lib/utils"

function Tag({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="tag"
      className={cn(
        "relative isolate inline-flex items-center px-1.5 py-0.5 font-mono text-xs text-foreground",
        // Borderless amber marker; hover skews and deepens like the header nav.
        "before:absolute before:inset-0 before:-z-10 before:rounded-[2px] before:bg-accent/25 before:transition-[background-color,transform] before:duration-200 hover:before:-skew-x-6 hover:before:bg-accent/50",
        "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

export { Tag }
