import Link from "next/link";

export default function SpiaggePage() {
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

        {/* TITOLO */}
        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            CASE VACANZA LA BANDERA
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Spiagge
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Alcune delle nostre spiagge preferite a Santa Teresa Gallura,
            tra mare cristallino, sabbia chiara e paesaggi di granito.
          </p>
        </div>

        {/* QUICK GUIDE */}
        <div className="mt-8 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
          <h2 className="text-lg font-semibold">
            🏖️ Quale spiaggia scegliere?
          </h2>

          <div className="mt-4 space-y-3 text-sm leading-6 text-stone-700">

            <p>
              👨‍👩‍👧‍👦 <span className="font-semibold">Con bambini:</span>{" "}
              Rena Bianca · Rena di Ponente · La Marmorata
            </p>

            <p>
              🤿 <span className="font-semibold">Per snorkeling:</span>{" "}
              Rena di Levante
            </p>

            <p>
              🚶 <span className="font-semibold">Senza auto:</span>{" "}
              Rena Bianca
            </p>

            <p>
              📸 <span className="font-semibold">Paesaggio di Capo Testa:</span>{" "}
              Rena di Ponente · Rena di Levante
            </p>

            <p>
              🌬️ <span className="font-semibold">Quando c&apos;è vento:</span>{" "}
              scegliete tra il lato di Ponente e quello di Levante in base
              alla direzione del vento.
            </p>

            <p>
              ☀️ <span className="font-semibold">Per una giornata di mare:</span>{" "}
              La Marmorata
            </p>

          </div>
        </div>

        {/* ELENCO SPIAGGE */}
        <div className="mt-8 space-y-4">

          {/* RENA BIANCA */}
          <Link
            href="/spiagge/rena-bianca"
            className="block rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-sky-700">
                  Santa Teresa Gallura
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  Rena Bianca
                </h2>

                <p className="mt-1 text-sm font-medium text-stone-700">
                  Il mare di Santa Teresa, a due passi dal centro.
                </p>

                <p className="mt-3 text-sm leading-6 text-stone-600">
                  Sabbia finissima, acqua cristallina e la comodità di
                  poter raggiungere la spiaggia direttamente a piedi.
                </p>
              </div>

              <span className="mt-1 text-xl text-sky-700">›</span>
            </div>
          </Link>

          {/* RENA DI PONENTE */}
          <Link
            href="/spiagge/rena-di-ponente"
            className="block rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-sky-700">
                  Capo Testa
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  Rena di Ponente
                </h2>

                <p className="mt-1 text-sm font-medium text-stone-700">
                  Sabbia chiara e mare turchese a Capo Testa.
                </p>

                <p className="mt-3 text-sm leading-6 text-stone-600">
                  Ampia, luminosa e con fondale graduale: una delle
                  spiagge più piacevoli di Capo Testa, anche per le famiglie.
                </p>
              </div>

              <span className="mt-1 text-xl text-sky-700">›</span>
            </div>
          </Link>

          {/* RENA DI LEVANTE */}
          <Link
            href="/spiagge/rena-di-levante"
            className="block rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-sky-700">
                  Capo Testa
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  Rena di Levante – Zia Colomba
                </h2>

                <p className="mt-1 text-sm font-medium text-stone-700">
                  Mare, granito e fondali da esplorare.
                </p>

                <p className="mt-3 text-sm leading-6 text-stone-600">
                  Sabbia, granito e zone rocciose: il lato di Capo Testa
                  ideale per chi ama nuotare e osservare il fondale.
                </p>
              </div>

              <span className="mt-1 text-xl text-sky-700">›</span>
            </div>
          </Link>

          {/* LA MARMORATA */}
          <Link
            href="/spiagge/la-marmorata"
            className="block rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-sky-700">
                  Santa Teresa Gallura
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  La Marmorata
                </h2>

                <p className="mt-1 text-sm font-medium text-stone-700">
                  Una grande baia per una giornata di mare.
                </p>

                <p className="mt-3 text-sm leading-6 text-stone-600">
                  Ampia, comoda e scenografica, con fondale graduale e
                  gli isolotti della Marmorata davanti alla costa.
                </p>
              </div>

              <span className="mt-1 text-xl text-sky-700">›</span>
            </div>
          </Link>

        </div>

        {/* NOTA */}
        <div className="mt-7 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            💡 Un consiglio
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            In Gallura il vento può cambiare rapidamente. Prima di scegliere
            la spiaggia, controllate le condizioni della giornata: a Capo
            Testa, in particolare, scegliere il lato più riparato può fare
            una grande differenza.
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