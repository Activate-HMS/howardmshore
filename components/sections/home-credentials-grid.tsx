import { Award, GraduationCap } from "lucide-react";

type Props = {
  credentials: string[];
  education: string[];
};

function CredentialCard({ label, icon: Icon }: { label: string; icon: typeof Award }) {
  return (
    <li>
      <p className="flex items-center gap-2.5 rounded-md border border-white/15 bg-white/10 px-3 py-2.5 text-sm font-medium leading-snug backdrop-blur-sm md:px-3.5 md:py-3">
        <Icon className="size-4 shrink-0 text-accent md:size-[18px]" aria-hidden />
        <span>{label}</span>
      </p>
    </li>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <h3 className="mb-3 text-xs font-bold tracking-[0.18em] uppercase md:mb-4 md:text-sm">
      {children}
    </h3>
  );
}

export function HomeCredentialsGrid({ credentials, education }: Props) {
  if (!credentials.length && !education.length) return null;

  return (
    <div className="relative bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-8 md:py-12">
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          {credentials.length > 0 && (
            <div>
              <SectionTitle>Credentials</SectionTitle>
              <ul className="grid list-none grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-2" role="list">
                {credentials.map((label) => (
                  <CredentialCard key={label} label={label} icon={Award} />
                ))}
              </ul>
            </div>
          )}

          {education.length > 0 && (
            <div>
              <SectionTitle>Education</SectionTitle>
              <ul className="grid list-none gap-2.5" role="list">
                {education.map((label) => (
                  <CredentialCard key={label} label={label} icon={GraduationCap} />
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}