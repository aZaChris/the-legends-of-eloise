import Timeline from "@/components/Timeline";

/**
 * Pagina Timeline: Una rotta dedicata per visualizzare esclusivamente la sequenza dei capitoli.
 * Può essere utilizzata per testare la narrazione o come visualizzazione alternativa.
 */
export default function TimelinePage() {
  return (
    <main className="bg-black min-h-screen text-white">
      <Timeline />
    </main>
  );
}
