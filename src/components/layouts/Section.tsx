import type { FC } from "react";
import Separator from "@/components/layouts/Separator";
import { cn } from "@/lib/utils";
import React from "react";

interface RootProps extends React.HTMLAttributes<HTMLDivElement> {
  hasSeparator?: boolean;
  separatorClass?: string;
  nextTheme?: string;
}

const Root: FC<RootProps> = ({
  className,
  hasSeparator = true,
  children,
  separatorClass,
  nextTheme,
}) => {
  return (
    <section
      className={cn(
        `bg-background text-foreground relative min-h-[40vh] flex flex-col items-center justify-center pt-12 ${
          hasSeparator
            ? "pb-[calc(4rem+4vw)] md:pb-[calc(6rem+4vw)]"
            : "md:pt-18 pb-18"
        } `,
        className,
      )}>
      {children}
      {hasSeparator && (
        <div className={cn("z-20", nextTheme)}>
          <Separator className={cn("fill-background", separatorClass)} />
        </div>
      )}
    </section>
  );
};

interface ContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Content: FC<ContentProps> = ({ className, children }) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-12 px-3 md:px-6 max-w-layout w-full items-center justify-center",
        className,
      )}>
      {children}
    </div>
  );
};

const Section = { Root, Content };

export default Section;
