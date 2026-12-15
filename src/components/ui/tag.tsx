import React from "react"

import { cn } from "@/lib/utils"

function Tag({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="tag"
      className={cn(
        "relative isolate inline-flex items-center px-1.5 py-0.5 font-mono text-xs text-foreground/75 transition-colors duration-200 hover:text-foreground",
        // No background at rest; hover reveals the skewed amber marker like the active header tab.
        "before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:-skew-x-6 before:rounded-[2px] before:bg-accent/40 before:transition-transform before:duration-200 hover:before:scale-x-100 hover:before:bg-accent/40 dark:hover:text-accent-foreground dark:hover:before:bg-accent",
        "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

export { Tag }
