
import Link from "next/link";

const seasons = [
  {
    name: "Bassa stagione",
    period: "1 ottobre – 31 maggio",
    color: "border-[#D8C2AD] bg-[#F7F1EB]",
    days: [
      ["Lunedì", ["organico"]],
      ["Martedì", ["carta"]],
      ["Mercoledì", ["secco"]],
      ["Giovedì", ["organico"]],
      ["Venerdì", ["plastica"]],
      ["Sabato", ["organico", "vetro"]],
    ],
  },
  {
    name: "Media stagione",
    period: "1–30 giugno · 1–30 settembre",
    color: "border-[#B9CAD8] bg-[#EEF3F6]",
    days: [
      ["Lunedì", ["organico", "plastica"]],
      ["Martedì", ["carta"]],
      ["Mercoledì", ["secco"]],
      ["Giovedì", ["organico"]],
      ["Venerdì", ["plastica"]],
      ["Sabato", ["organico", "vetro"]],
    ],
  },
  {
    name: "Alta stagione",
    period: "1 luglio – 31 agosto",
    color: "border-[#C7D0B7] bg-[#F0F3EA]",
    days: [
      ["Lunedì", ["organico", "plastica"]],
      ["Martedì", ["vetro"]],
      ["Mercoledì", ["secco", "organico"]],
      ["Giovedì", ["carta"]],
      ["Venerdì", ["plastica"]],
      ["Sabato", ["vetro", "organico"]],
    ],
  },
] as const;

const wasteTypes = {
  organico: {
    label: "Organico",
    color: "bg-[#95613E]",
  },
  carta: {
    label: "Carta e cartone",
    color: "bg-[#3977A5]",
  },
  secco: {
    label: "Secco residuo",
    color: "bg-[#777777]",
  },
  plastica: {
    label: "Plastica e metalli",
    color: "bg-[#D6A928]",
  },
  vetro: {
    label: "Vetro",
    color: "bg-[#4D9165]",
  },
} as const;

type WasteType = keyof typeof wasteTypes;

export default function RaccoltaDifferenziataPage() {
  return (
    <main className="min-h-screen bg-[#F7F6F1] text-stone-800">
      <div className="mx-auto max-w-5xl px-5 py-7 sm:px-8 sm:py-10">

        <Link
          href="/info-utili"
          className="text-sm font-medium text-[#315B50] hover:underline"
        >
          ← Torna alle Info utili
        </Link>

        <header className="mx-auto mb-9 mt-8 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#668276]">
            CASE VACANZA LA BANDERA
          </p>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#315B50] sm:text-4xl">
            Raccolta differenziata
          </h1>

          <p className="mt-2 text-lg font-medium text-stone-600">
            Santa Teresa Gallura · 2027
          </p>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-stone-600">
            Consultate il calendario per sapere quali rifiuti conferire
            ogni giorno. Le modalità di raccolta cambiano in base
            alla stagione.
          </p>
        </header>

        <div className="grid gap-5 lg:grid-cols-3">
          {seasons.map((season) => (
            <section
              key={season.name}
              className={`overflow-hidden rounded-2xl border ${season.color} p-4 shadow-sm sm:p-5`}
            >
              <div className="mb-5">
                <h2 className="text-xl font-semibold text-[#315B50]">
                  {season.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-stone-600">
                  {season.period}
                </p>
              </div>

              <div className="space-y-2">
                {season.days.map(([day, types]) => (
                  <div
                    key={day}
                    className="rounded-xl bg-white/90 px-3 py-3 shadow-sm"
                  >
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-stone-500">
                      {day}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {types.map((type) => {
                        const waste = wasteTypes[type as WasteType];

                        return (
                          <span
                            key={type}
                            className={`${waste.color} inline-flex rounded-full px-2.5 py-1 text-xs font-semibold text-white`}
                          >
                            {waste.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-9 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-semibold text-[#315B50]">
            Come riconoscere i rifiuti
          </h2>

          <p className="mt-1 text-sm text-stone-500">
            I colori aiutano a individuare rapidamente la tipologia di raccolta.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(Object.keys(wasteTypes) as WasteType[]).map((type) => (
              <div key={type} className="flex items-center gap-3">
                <span
                  className={`h-4 w-4 shrink-0 rounded-full ${wasteTypes[type].color}`}
                />
                <span className="text-sm font-medium text-stone-700">
                  {wasteTypes[type].label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5 rounded-2xl bg-[#315B50] p-5 text-white sm:p-6">
          <h2 className="text-lg font-semibold">
            Informazioni e assistenza
          </h2>

          <p className="mt-3 text-sm leading-6 text-white/90">
            Per informazioni sul servizio di raccolta differenziata
            potete contattare il numero verde comunale.
          </p>

          <a
            href="tel:800530980"
            className="mt-4 inline-block text-2xl font-semibold tracking-wide"
          >
            800 530 980
          </a>

          <p className="mt-3 text-xs text-white/75">
            Comune di Santa Teresa Gallura
          </p>

          <a
            href="https://www.comune.santateresagallura.ss.it/it/page/raccolta-differenziata"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-medium text-white underline underline-offset-4"
          >
            Consulta il sito ufficiale del Comune →
          </a>
        </section>

        <section className="mt-5 rounded-2xl border border-[#D8C2AD] bg-[#F7F1EB] p-5">
          <h2 className="font-semibold text-[#315B50]">
            Un&apos;attenzione durante il soggiorno
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Se il giorno del check-out non coincide con quello previsto
            per il ritiro dei rifiuti, non lasciate i sacchi all&apos;esterno
            dell&apos;appartamento. In caso di necessità potete utilizzare
            l&apos;Ecoisola comunale, rispettando le modalità di accesso
            e conferimento previste dal Comune.
          </p>
        </section>

        <footer className="mt-9 pb-5 text-center text-xs text-stone-400">
          Case Vacanza La Bandera · Gallura Booking
        </footer>

      </div>
    </main>
  );
}
