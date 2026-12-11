import { DesktopSidebar } from "@/components/DesktopSidebar";
import { BottomNav } from "@/components/BottomNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-base">
      <DesktopSidebar />
      <div className="flex justify-center lg:pl-60">
        <div className="relative min-h-screen w-full max-w-[420px] border-line/60 sm:border-x">
          {children}
          <BottomNav />
        </div>
      </div>
    </div>
  );
}
