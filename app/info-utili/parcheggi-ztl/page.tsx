"use client";

import Link from "next/link";

export default function ParcheggiZtlPage() {

  const apriIndicazioni = (destinazione: string) => {
    if (!navigator.geolocation) {
      alert(
        "La geolocalizzazione non è disponibile su questo dispositivo."
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const destinazioneCodificata =
          encodeURIComponent(destinazione);

        const url =
          `https://www.google.com/maps/dir/?api=1` +
          `&origin=${lat},${lon}` +
          `&destination=${destinazioneCodificata}` +
          `&travelmode=driving`;

        window.open(url, "_blank", "noopener,noreferrer");
      },

      () => {
        const destinazioneCodificata =
          encodeURIComponent(destinazione);

        const url =
          `https://www.google.com/maps/dir/?api=1` +
          `&destination=${destinazioneCodificata}` +
          `&travelmode=driving`;

        window.open(url, "_blank", "noopener,noreferrer");
      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white px-6 py-8 shadow-sm">

        {/* TORNA A INFO UTILI */}
        <Link
          href="/info-utili"
          className="text-sm font-medium text-sky-700"
        >
          ← Torna a Info Utili
        </Link>

        {/* TITOLO */}
        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            CASE VACANZA LA BANDERA
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            🚗 Parcheggi e ZTL
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Alcuni parcheggi utili per raggiungere il centro di
            Santa Teresa Gallura e le informazioni sulla ZTL.
          </p>
        </div>

        {/* PARCHEGGI */}
        <div className="mt-8 grid gap-4">

          {/* VIA VALLE D'AOSTA */}
          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

            <h2 className="text-lg font-semibold">
              🅿️ Parcheggio Via Valle d&apos;Aosta
            </h2>

            <p className="mt-3 text-sm leading-6 text-stone-600">
              📍 Via Valle d&apos;Aosta
              <br />
              Santa Teresa Gallura
            </p>

            <button
              type="button"
              onClick={() =>
                apriIndicazioni(
                  "Parcheggio Via Valle d'Aosta, Santa Teresa Gallura"
                )
              }
              className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
            >
              🚗 Indicazioni stradali
            </button>

          </div>

          {/* PIAZZA BRUNO MODESTO */}
          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

            <h2 className="text-lg font-semibold">
              🅿️ Parcheggio Piazza Bruno Modesto
            </h2>

            <p className="mt-3 text-sm leading-6 text-stone-600">
              📍 Piazza Bruno Modesto
              <br />
              Santa Teresa Gallura
            </p>

            <button
              type="button"
              onClick={() =>
                apriIndicazioni(
                  "Piazza Bruno Modesto, Santa Teresa Gallura"
                )
              }
              className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
            >
              🚗 Indicazioni stradali
            </button>

          </div>

          {/* PIAZZA DELLA LIBERTA */}
          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

            <h2 className="text-lg font-semibold">
              🅿️ Parcheggio Piazza della Libertà
            </h2>

            <p className="mt-3 text-sm leading-6 text-stone-600">
              📍 Piazza della Libertà
              <br />
              Santa Teresa Gallura
            </p>

            <button
              type="button"
              onClick={() =>
                apriIndicazioni(
                  "Parcheggio Piazza della Libertà, Santa Teresa Gallura"
                )
              }
              className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
            >
              🚗 Indicazioni stradali
            </button>

          </div>

          {/* PORTO */}
          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

            <h2 className="text-lg font-semibold">
              🅿️ Parcheggio del Porto
            </h2>

            <p className="mt-3 text-sm leading-6 text-stone-600">
              📍 Piazza Villamarina
              <br />
              Santa Teresa Gallura
            </p>

            <button
              type="button"
              onClick={() =>
                apriIndicazioni(
                  "Parcheggio Porto Santa Teresa Gallura, Piazza Villamarina"
                )
              }
              className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
            >
              🚗 Indicazioni stradali
            </button>

          </div>

        </div>

        {/* ZTL */}
        <div className="mt-6 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">

          <h2 className="text-lg font-semibold">
            🚫 Zona a Traffico Limitato
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Nel centro di Santa Teresa Gallura sono presenti aree
            soggette a limitazioni del traffico. Prima di accedere
            in auto, verificate sempre la segnaletica e le disposizioni
            in vigore.
          </p>

          <a
            href="https://www.comune.santateresagallura.ss.it/it/topics/ztl"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-sky-200 transition hover:bg-sky-100"
          >
            🚫 Consulta la ZTL sul sito del Comune
          </a>

        </div>

                {/* PARCHEGGI E TARIFFE */}
        <div className="mt-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            🅿️ Parcheggi e tariffe
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Periodi di attivazione, tariffe e modalità della sosta a
            pagamento possono cambiare di stagione in stagione.
          </p>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Prima di parcheggiare, vi consigliamo di verificare sempre
            la segnaletica presente e le informazioni aggiornate
            pubblicate dal Comune di Santa Teresa Gallura.
          </p>

          <a
            href="https://www.comune.santateresagallura.ss.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-xl bg-white px-4 py-3 text-center font-medium text-amber-800 ring-1 ring-amber-200 transition hover:bg-amber-100"
          >
            🅿️ Verifica informazioni aggiornate
          </a>
        </div>

        {/* FOOTER */}
        <p className="mt-9 text-center text-xs text-stone-400">
          Case Vacanza La Bandera · Gallura Booking
        </p>

      </section>
    </main>
  );
}