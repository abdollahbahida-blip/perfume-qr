import { createFileRoute, redirect } from "@tanstack/react-router";
import ImportStudio from "@/components/dashboard/import/ImportStudio";
import { listAllShops } from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/dashboard/import")({
  ssr: false,
  beforeLoad: ({ context }) => {
    if (context.user?.role !== "admin") throw redirect({ to: "/dashboard" });
  },
  loader: () => listAllShops(),
  head: () => ({ meta: [{ title: "استيراد صور العطور — Perfume QR" }] }),
  component: ImportPage,
});

function ImportPage() {
  const shops = Route.useLoaderData();

  return (
    <div className="px-6 py-10 md:px-10 md:py-14">
      <p className="label-caps">Super admin</p>
      <h1 className="mt-3 text-4xl md:text-5xl">استيراد صور العطور</h1>
      <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
        Import d'images en lot : déposez une ou plusieurs photos d'étagère, l'IA repère chaque parfum,
        le découpe individuellement et prépare sa photo de studio. Vous relisez, corrigez, puis
        importez tout d'un clic.
      </p>

      <div className="mt-10">
        <ImportStudio shops={shops} />
      </div>
    </div>
  );
}