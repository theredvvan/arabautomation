import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container-vence flex flex-col items-center justify-between gap-3 py-8 text-[15px] text-muted sm:flex-row">
        <span>{footer.left}</span>
        <span>{footer.right}</span>
      </div>
    </footer>
  );
}
