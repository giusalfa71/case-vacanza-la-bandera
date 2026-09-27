import Link from "next/link";

export default function AppartamentiPage() {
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
            I nostri appartamenti
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Scegli l&apos;appartamento in cui soggiorni per trovare tutte
            le informazioni utili sulla casa, i servizi e il tuo soggiorno.
          </p>
        </div>

        {/* APPARTAMENTI */}
        <div className="mt-9 space-y-5">

          {/* LA BANDERA TERRACE */}
          <Link
            href="/appartamenti/bandera1"
            className="block rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-3xl">
                  🏡
                </div>

                <h2 className="mt-3 text-xl font-semibold">
                  La Bandera Terrace
                </h2>

                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Trilocale con terrazza, giardino e barbecue.
                </p>

                <p className="mt-2 text-sm font-medium text-sky-700">
                  2 camere · 1 bagno · Terrazza · Giardino
                </p>
              </div>

              <span
                className="shrink-0 text-3xl font-light text-sky-600"
                aria-hidden="true"
              >
                ›
              </span>
            </div>
          </Link>

          {/* LA BANDERA PANORAMA */}
          <Link
            href="/appartamenti/bandera2"
            className="block rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-3xl">
                  🌅
                </div>

                <h2 className="mt-3 text-xl font-semibold">
                  La Bandera Panorama
                </h2>

                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Trilocale con balcone e vista panoramica sul paese.
                </p>

                <p className="mt-2 text-sm font-medium text-sky-700">
                  2 camere · 1 bagno · Balcone · Vista paese
                </p>
              </div>

              <span
                className="shrink-0 text-3xl font-light text-sky-600"
                aria-hidden="true"
              >
                ›
              </span>
            </div>
          </Link>

        </div>

        {/* NOTA */}
        <div className="mt-8 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
          <h2 className="font-semibold">
            ℹ️ Informazioni sul soggiorno
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            All&apos;interno della scheda del tuo appartamento trovi tutte
            le informazioni sulla casa, aria condizionata, biancheria,
            energia, raccolta differenziata, regole e assistenza.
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