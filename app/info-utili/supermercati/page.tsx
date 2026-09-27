"use client";

import Link from "next/link";

export default function SupermercatiPage() {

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

        /*
          Apre Google Maps impostando:
          - partenza = posizione attuale del dispositivo
          - destinazione = supermercato selezionato
          - modalità = auto
        */
        const url =
          `https://www.google.com/maps/dir/?api=1` +
          `&origin=${lat},${lon}` +
          `&destination=${destinazioneCodificata}` +
          `&travelmode=driving`;

        window.open(url, "_blank", "noopener,noreferrer");
      },

      () => {
        /*
          Se l'utente non concede la posizione,
          apriamo comunque la destinazione.
          Google Maps potrà utilizzare autonomamente
          la posizione del dispositivo.
        */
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
            🛒 Supermercati e spesa
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Alcuni supermercati di Santa Teresa Gallura utili
            per la spesa durante il soggiorno.
          </p>
        </div>

        {/* SUPERMERCATI */}
        <div className="mt-8 grid gap-4">

          {/* DESPAR */}
          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

            <h2 className="text-lg font-semibold">
              Despar
            </h2>

            <div className="mt-3 space-y-2 text-sm leading-6 text-stone-600">

              <p>
                📍 Via Nazionale 30
                <br />
                07028 Santa Teresa Gallura
              </p>

              <a
                href="tel:+390789754148"
                className="block font-medium text-sky-700"
              >
                📞 0789 754148
              </a>

            </div>

            <button
              type="button"
              onClick={() =>
                apriIndicazioni(
                  "Despar, Via Nazionale 30, Santa Teresa Gallura"
                )
              }
              className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
            >
              🚗 Indicazioni stradali
            </button>

          </div>

          {/* DETTORI MARKET */}
          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

            <h2 className="text-lg font-semibold">
              Dettori Market Crai Extra
            </h2>

            <div className="mt-3 space-y-2 text-sm leading-6 text-stone-600">

              <p>
                📍 Via Nazionale
                <br />
                07028 Santa Teresa Gallura
              </p>

              <a
                href="tel:+390789754796"
                className="block font-medium text-sky-700"
              >
                📞 0789 754796
              </a>

            </div>

            <button
              type="button"
              onClick={() =>
                apriIndicazioni(
                  "Dettori Market Crai Extra, Via Nazionale, Santa Teresa Gallura"
                )
              }
              className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
            >
              🚗 Indicazioni stradali
            </button>

          </div>

          {/* COOP */}
          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

            <h2 className="text-lg font-semibold">
              Coop
            </h2>

            <div className="mt-3 space-y-2 text-sm leading-6 text-stone-600">

              <p>
                📍 Via Nazionale 2
                <br />
                07028 Santa Teresa Gallura
              </p>

              <a
                href="tel:+390789754091"
                className="block font-medium text-sky-700"
              >
                📞 0789 754091
              </a>

            </div>

            <button
              type="button"
              onClick={() =>
                apriIndicazioni(
                  "Coop, Via Nazionale 2, Santa Teresa Gallura"
                )
              }
              className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
            >
              🚗 Indicazioni stradali
            </button>

          </div>

          {/* EUROSPIN */}
          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

            <h2 className="text-lg font-semibold">
              Eurospin
            </h2>

            <div className="mt-3 space-y-2 text-sm leading-6 text-stone-600">

              <p>
                📍 Via La Marina 10
                <br />
                07028 Santa Teresa Gallura
              </p>

            </div>

            <button
              type="button"
              onClick={() =>
                apriIndicazioni(
                  "Eurospin, Via La Marina 10, Santa Teresa Gallura"
                )
              }
              className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
            >
              🚗 Indicazioni stradali
            </button>

          </div>

        </div>

        {/* NOTA */}
        <div className="mt-6 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">

          <h2 className="font-semibold">
            📍 Come funzionano le indicazioni
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Toccando “Indicazioni stradali”, il dispositivo può chiedere
            l&apos;autorizzazione ad accedere alla posizione. Il percorso
            verrà calcolato dalla posizione in cui vi trovate fino al
            supermercato scelto.
          </p>

        </div>

        {/* NOTA ORARI */}
        <div className="mt-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">

          <h2 className="font-semibold">
            🕘 Orari
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Gli orari di apertura possono cambiare durante la stagione.
            Consigliamo di verificarli prima di recarsi al punto vendita.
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