import Image from "next/image";
import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/admin-nav";
import { PageTransition } from "@/components/admin/motion";
import { requireUser } from "@/lib/admin/auth";
import { listBookingRequests } from "@/lib/admin/store";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const waiting = (await listBookingRequests()).filter((r) => !r.handledAt).length;
  const quiet = "cursor-pointer text-white/80 underline-offset-4 outline-none hover:text-white hover:underline focus-visible:underline";
  return (
    <div className="lg:grid lg:min-h-screen lg:grid-cols-[232px_minmax(0,1fr)]">
      {/* A sidebar on computers, a menu fixed to the bottom on phones and small tablets. */}
      <header className="flex items-center justify-between bg-primary px-4 text-white md:px-8 lg:sticky lg:top-0 lg:h-screen lg:flex-col lg:items-stretch lg:justify-start lg:overflow-y-auto lg:px-0">
        <Link href="/admin/" aria-label="Dashboard" className="py-4 lg:px-7 lg:pt-8 lg:pb-9">
          <Image src="/assets/shared/822b31ad-HMS-LogoFoot-2.png" alt="Howard M. Shore" width={377} height={50} className="h-6 w-auto" />
        </Link>
        <AdminNav waiting={waiting} />
        <div className="flex items-center gap-5 text-sm lg:mt-auto lg:flex-wrap lg:gap-y-1.5 lg:px-7 lg:py-7">
          <span className="hidden w-full truncate font-semibold lg:block">{user.name}</span>
          <a href="/" target="_blank" className={quiet}>
            View site
          </a>
          <form action={logout}>
            <button type="submit" className={quiet}>
              Sign out
            </button>
          </form>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1240px] min-w-0 px-4 pt-8 pb-32 md:px-8 md:pt-12 lg:pb-20 xl:px-12">
        <PageTransition>{children}</PageTransition>
      </main>
    </div>
  );
}
