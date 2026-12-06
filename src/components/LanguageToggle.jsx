import { useLang } from "@/lib/i18n";

export default function LanguageToggle({ className = "" }) {
  const { lang, setLang } = useLang();

  const base = "px-2.5 py-1 text-[11.5px] transition-colors rounded-full";
  const active = "bg-primary text-primary-foreground";
  const idle = "text-muted-foreground hover:text-foreground";

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-full border border-border p-0.5 ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang("ar")}
        aria-pressed={lang === "ar"}
        className={`${base} ${lang === "ar" ? active : idle}`}
      >
        العربية
      </button>
      <button
        type="button"
        onClick={() => setLang("fr")}
        aria-pressed={lang === "fr"}
        className={`${base} ${lang === "fr" ? active : idle}`}
      >
        Français
      </button>
    </div>
  );
}