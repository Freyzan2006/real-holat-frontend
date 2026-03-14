import * as React from "react"
import { cn } from "../../lib/utils"

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("container max-w-292.5 min-h-screen flex flex-col items-center justify-center mx-auto px-5", className)}
        {...props}
      />
    )
  }
)

Container.displayName = "Container"