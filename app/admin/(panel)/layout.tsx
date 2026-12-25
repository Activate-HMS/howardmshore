import { logout } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/admin-nav";
import { requireUser } from "@/lib/admin/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="min-h-screen md:grid md:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="bg-[#0c2a33] p-3 text-white md:sticky md:top-0 md:flex md:h-screen md:flex-col md:p-4">
        <p className="mb-3 px-3 font-serif text-lg md:mb-6 md:pt-2">Howard M. Shore</p>
        <AdminNav />
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/15 px-3 pt-3 text-sm md:mt-auto md:block">
          <p className="min-w-0 truncate text-white/75">{user.name}</p>
          <div className="flex shrink-0 gap-4 md:mt-2">
            <a href="/" target="_blank" className="text-white/90 underline-offset-4 hover:underline">
              View site
            </a>
            <form action={logout}>
              <button type="submit" className="cursor-pointer text-white/90 underline-offset-4 hover:underline">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <main className="mx-auto w-full max-w-6xl p-4 md:p-8">{children}</main>
    </div>
  );
}
