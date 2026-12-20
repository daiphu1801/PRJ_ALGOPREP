// Full-width strip pinned to the bottom edge telling visitors the page runs on canned data. Rendered
// only while NEXT_PUBLIC_MOCK_DATA is on (e.g. a Vercel preview with no backend), so it never shows in a
// real build. Fixed amber (not a theme token) so it reads the same in light and dark mode.
import { isMockMode } from "@/shared/api";
import { getT } from "@/shared/i18n/server";

export async function DemoBanner() {
  if (!isMockMode()) return null;
  const t = await getT("common");

  return (
    <div
      role="note"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex items-center justify-center gap-2 bg-amber-400 px-3 py-0.5 text-center text-[11px] font-semibold text-amber-950 shadow-[0_-2px_8px_rgba(0,0,0,0.15)]"
    >
      <span className="rounded bg-amber-950 px-1.5 text-[10px] leading-4 font-bold tracking-wider text-amber-100">
        {t("demoBadge")}
      </span>
      <span>{t("demoBanner")}</span>
    </div>
  );
}
