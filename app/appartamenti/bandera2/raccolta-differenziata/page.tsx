import Link from "next/link";

export default function RaccoltaDifferenziataBandera2Page() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white px-6 py-8 shadow-sm">

        {/* TORNA ALL'APPARTAMENTO */}
        <Link
          href="/appartamenti/bandera2"
          className="text-sm font-medium text-sky-700"
        >
          ← Torna a La Bandera Panorama
        </Link>

        {/* INTESTAZIONE */}
        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            CASE VACANZA LA BANDERA
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Raccolta differenziata
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Durante il soggiorno vi chiediamo di seguire le indicazioni
            per la raccolta differenziata previste dal Comune di
            Santa Teresa Gallura.
          </p>
        </div>

        {/* COME DIFFERENZIARE */}
        <div className="mt-8 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <div className="text-2xl">
            ♻️
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            Come differenziare i rifiuti
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Separate correttamente organico, plastica e metalli,
            carta e cartone, vetro e rifiuto secco residuo.
          </p>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Prima di conferire i rifiuti, controllate sempre il calendario
            previsto per il giorno di raccolta.
          </p>
        </div>

        {/* CALENDARIO */}
        <div className="mt-5 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
          <div className="text-2xl">
            📅
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            Calendario della raccolta
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Giorni e modalità di raccolta possono variare nel corso dell&apos;anno.
            Per questo è consigliabile consultare sempre il calendario ufficiale
            aggiornato del Comune di Santa Teresa Gallura.
          </p>

          <a
            href="https://www.comune.santateresagallura.ss.it/it/page/raccolta-differenziata"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-xl bg-sky-600 px-4 py-3 text-center font-semibold text-white"
          >
            📅 Consulta le informazioni ufficiali
          </a>
        </div>

        {/* PARTENZA */}
        <div className="mt-5 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <div className="text-2xl">
            🧳
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            Il giorno della partenza
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Se il giorno del check-out non coincide con il giorno previsto
            per il ritiro di una determinata tipologia di rifiuto, non
            lasciate sacchi all&apos;esterno dell&apos;appartamento.
          </p>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            In caso di necessità potete utilizzare l&apos;Ecoisola comunale,
            seguendo le modalità di accesso e conferimento previste dal Comune.
          </p>
        </div>

        {/* CONSIGLIO */}
        <div className="mt-5 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            💡 Un consiglio
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            In caso di dubbi su come conferire un rifiuto, è meglio
            verificare prima le indicazioni ufficiali oppure contattarci.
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