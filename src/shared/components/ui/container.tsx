import * as React from "react"
import { cn } from "@/shared/lib/utils"

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("container mx-auto px-5", className)}
        {...props}
      />
    )
  }
)

Container.displayName = "Container"