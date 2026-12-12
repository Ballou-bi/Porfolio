import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
};

export function SectionHeading({ index, label, title }: SectionHeadingProps) {
  return (
    <div className="mb-16 md:mb-24">
      <Reveal>
        <p className="eyebrow mb-6 flex items-center gap-4">
          <span className="text-accent">{index}</span>
          <span aria-hidden="true" className="h-px w-10 bg-line" />
          <span>{label}</span>
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="display max-w-[16ch] text-[clamp(2.75rem,8vw,7rem)]">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
