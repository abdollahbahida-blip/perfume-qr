import { Eye, MessageCircle } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";

export default function AnalyticsTab({ analytics }) {
  const data = analytics ?? { visits: 0, whatsapps: 0, visits30: 0, whatsapps30: 0 };

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h2 className="text-2xl">Statistiques</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          L'audience de votre catalogue public, mise à jour à chaque visite.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard
          label="Visites · 30 jours"
          value={data.visits30}
          hint={`${data.visits} depuis l'ouverture`}
        />
        <StatCard
          label="Clics WhatsApp · 30 jours"
          value={data.whatsapps30}
          hint={`${data.whatsapps} depuis l'ouverture`}
        />
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5 text-[12.5px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Eye className="size-3.5" strokeWidth={1.7} />
          Une visite = une ouverture de votre boutique
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MessageCircle className="size-3.5" strokeWidth={1.7} />
          Un clic = une commande envoyée sur WhatsApp
        </span>
      </div>
    </div>
  );
}