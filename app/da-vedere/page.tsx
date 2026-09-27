import Link from "next/link";

const luoghi = [
  {
    icona: "⛵",
    titolo: "Arcipelago di La Maddalena",
    sottotitolo: "Una giornata tra isole, calette e mare cristallino",
    testo:
      "Una delle escursioni più belle da fare durante una vacanza nel nord della Sardegna. Le gite in barca permettono di scoprire alcune delle baie più suggestive dell’arcipelago, con soste per fare il bagno e ammirare paesaggi difficili da raggiungere via terra.",
    consiglio:
      "Ideale per una giornata intera. In alta stagione è consigliabile prenotare l’escursione in anticipo.",
  },
  {
    icona: "🪨",
    titolo: "Capo Testa",
    sottotitolo: "Granito, mare e panorami spettacolari",
    testo:
      "Uno dei luoghi simbolo di Santa Teresa Gallura. Le grandi rocce di granito modellate dal vento, le piccole calette e i sentieri affacciati sul mare rendono Capo Testa perfetto sia per una giornata di mare sia per una passeggiata panoramica.",
    consiglio:
      "Da vedere anche nel tardo pomeriggio, quando la luce sul granito diventa particolarmente suggestiva.",
  },
  {
    icona: "🌙",
    titolo: "Valle della Luna",
    sottotitolo: "Un paesaggio unico tra rocce e Mediterraneo",
    testo:
      "Situata nella penisola di Capo Testa, la Valle della Luna è caratterizzata da enormi formazioni granitiche, piccole insenature e sentieri immersi nella macchia mediterranea. È uno dei luoghi più particolari e selvaggi della zona.",
    consiglio:
      "Meglio utilizzare scarpe comode: alcuni tratti del percorso sono irregolari.",
  },
  {
    icona: "🏰",
    titolo: "Torre di Longonsardo",
    sottotitolo: "Il panorama su Santa Teresa e sulle Bocche di Bonifacio",
    testo:
      "La torre domina il promontorio sopra il porto e rappresenta uno dei principali monumenti storici di Santa Teresa Gallura. Dall’area circostante si gode di una splendida vista sul mare, sul paese e, nelle giornate più limpide, sulla Corsica.",
    consiglio:
      "Una visita semplice da abbinare a una passeggiata nel centro di Santa Teresa.",
  },
  {
    icona: "🏺",
    titolo: "Sito archeologico Lu Brandali",
    sottotitolo: "Alla scoperta della Gallura nuragica",
    testo:
      "Un interessante complesso archeologico che permette di conoscere la storia più antica del territorio. Il sito comprende un nuraghe, un villaggio e una tomba dei giganti immersi nel paesaggio naturale della Gallura.",
    consiglio:
      "Una buona alternativa al mare, soprattutto nelle giornate meno adatte alla spiaggia.",
  },
  {
    icona: "🇫🇷",
    titolo: "Bonifacio e Corsica",
    sottotitolo: "Una giornata oltre le Bocche di Bonifacio",
    testo:
      "Dal porto di Santa Teresa è possibile raggiungere Bonifacio, nel sud della Corsica. La città è famosa per la cittadella costruita sulle alte falesie bianche, il porto e le caratteristiche stradine del centro storico.",
    consiglio:
      "Ricordate di verificare orari dei traghetti e documenti necessari prima della partenza.",
  },
  {
    icona: "🌅",
    titolo: "Costa Paradiso",
    sottotitolo: "Granito rosso, calette e tramonti",
    testo:
      "Un tratto di costa spettacolare caratterizzato da rocce di granito rosso, mare trasparente e piccole baie. È una bella escursione in auto per scoprire un paesaggio diverso da quello di Santa Teresa Gallura.",
    consiglio:
      "Particolarmente suggestiva nel pomeriggio e al tramonto.",
  },
];

export default function DaVederePage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white px-6 py-8 shadow-sm">

        {/* TORNA ALLA HOME */}
        <Link
          href="/"
          className="text-sm font-medium text-sky-700"
        >
          ← Torna alla Home
        </Link>

        {/* INTESTAZIONE */}
        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            CASE VACANZA LA BANDERA
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Da vedere
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Luoghi, panorami ed esperienze da non perdere durante la vostra
            vacanza a Santa Teresa Gallura.
          </p>
        </div>

        {/* INTRO */}
        <div className="mt-7 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
          <p className="text-sm leading-6 text-stone-600">
            Dalle escursioni in barca nell&apos;Arcipelago di La Maddalena ai
            paesaggi granitici di Capo Testa, fino alla possibilità di
            trascorrere una giornata in Corsica: qui trovate alcune idee per
            scoprire il territorio anche oltre le spiagge.
          </p>
        </div>

        {/* LUOGHI */}
        <div className="mt-9 space-y-5">
          {luoghi.map((luogo) => (
            <div
              key={luogo.titolo}
              className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200"
            >
              <div className="text-2xl">
                {luogo.icona}
              </div>

              <h2 className="mt-3 text-xl font-semibold">
                {luogo.titolo}
              </h2>

              <p className="mt-1 font-medium text-sky-700">
                {luogo.sottotitolo}
              </p>

              <p className="mt-4 text-sm leading-6 text-stone-600">
                {luogo.testo}
              </p>

              <div className="mt-4 border-t border-stone-200 pt-4">
                <p className="text-sm leading-6 text-stone-600">
                  <span className="font-semibold text-stone-800">
                    💡 Consiglio:
                  </span>{" "}
                  {luogo.consiglio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* NOTA */}
        <div className="mt-8 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            🚗 Per organizzare la giornata
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Per alcune destinazioni è consigliabile partire al mattino,
            soprattutto nei mesi di luglio e agosto. Per escursioni in barca
            e traghetti è sempre meglio verificare disponibilità e orari
            prima della partenza.
          </p>
        </div>

        {/* FOOTER */}
        <p className="mt-9 text-center text-xs text-stone-400">
          Case Vacanza La Bandera · Gallura Booking
        </p>

      </section>
    </main>
  );
}