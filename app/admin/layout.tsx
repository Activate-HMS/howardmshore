import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s - Admin" },
  description: null,
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex-1 bg-muted">{children}</div>;
}
