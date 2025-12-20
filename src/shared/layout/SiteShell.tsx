export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <main className="pf-container pt-0 pb-28 overflow-visible">{children}</main>
    </div>
  );
}
