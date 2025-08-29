import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className = "", ...props }: CardProps) {
   return <div className={"rounded-lg border border-neutral-200 bg-white shadow-sm " + className} {...props} />;
}

export function CardHeader({ className = "", ...props }: CardProps) {
   return <div className={"p-4 border-b border-neutral-200 " + className} {...props} />;
}

export function CardContent({ className = "", ...props }: CardProps) {
   return <div className={"p-4 " + className} {...props} />;
}

export function CardFooter({ className = "", ...props }: CardProps) {
   return <div className={"p-4 border-t border-neutral-200 " + className} {...props} />;
}
