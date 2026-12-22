import { useLang } from "@/lib/i18n";

const OPTIONS = [
  { code: "ar", label: "العربية" },
  { code: "fr", label: "Français" },
];

// Elegant bilingual selector: two segments inside one pill, in the current
// theme's gold accent. Switching is instant (no reload) and remembered.
export default function LanguageToggle({ className = "" }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="group"
      aria-label="Langue / اللغة"
      className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-card/70 p-0.5 ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-pressed={active}
            lang={option.code}
            className={`cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] transition-colors duration-300 sm:text-[11.5px] ${
              active
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-accent"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}