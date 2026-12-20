// Fixed corner pill telling visitors the page runs on canned data. Rendered only while
// NEXT_PUBLIC_MOCK_DATA is on (e.g. a Vercel preview with no backend), so it never shows in a real build.
import { isMockMode } from "@/shared/api";
import { getT } from "@/shared/i18n/server";

export async function DemoBanner() {
  if (!isMockMode()) return null;
  const t = await getT("common");

  return (
    <div
      role="note"
      className="pointer-events-none fixed bottom-3 left-3 z-[60] max-w-[calc(100vw-1.5rem)] rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] shadow-md"
    >
      {t("demoBanner")}
    </div>
  );
}
