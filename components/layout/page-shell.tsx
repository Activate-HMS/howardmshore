import { SectionReveal } from "@/components/sections/section-reveal";

export function PageShell({
  title,
  children,
  subtitle,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <h1 className="text-4xl font-serif">{title}</h1>
          {subtitle && <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      <SectionReveal className="mx-auto max-w-7xl px-4 py-12 lg:px-8">{children}</SectionReveal>
    </>
  );
}