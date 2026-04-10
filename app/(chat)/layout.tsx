import { ko } from "@/lib/messages/ko";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* TODO: 사이드바 */}
      <aside className="w-64 shrink-0 border-r border-border bg-sidebar hidden md:block">
        <div className="p-4">
          <p className="text-sm text-muted-foreground">{ko.chat.dev.sidebarPlaceholder}</p>
        </div>
      </aside>
      <main className="flex flex-1 flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
