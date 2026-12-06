import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    text: "الصفحة التي تبحث عنها غير موجودة.",
    back: "رجوع",
    home: "من البداية",
  },
  fr: {
    text: "La page que vous cherchez n'existe pas.",
    back: "Retour",
    home: "Recommencer",
  },
};

export function NotFound({ children }) {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-24 text-center">
      <p className="text-6xl font-semibold tracking-tight">404</p>
      <p className="text-muted-foreground">{children ?? t.text}</p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => window.history.back()}>
          {t.back}
        </Button>
        <Button asChild>
          <Link to="/">{t.home}</Link>
        </Button>
      </div>
    </div>
  );
}