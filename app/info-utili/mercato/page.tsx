"use client";

import Link from "next/link";

export default function MercatoPage() {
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

        const destinazioneCodificata = encodeURIComponent(destinazione);

        const url =
          `https://www.google.com/maps/dir/?api=1` +
          `&origin=${lat},${lon}` +
          `&destination=${destinazioneCodificata}` +
          `&travelmode=walking`;

        window.open(url, "_blank", "noopener,noreferrer");
      },

      () => {
        const destinazioneCodificata = encodeURIComponent(destinazione);

        const url =
          `https://www.google.com/maps/dir/?api=1` +
          `&destination=${destinazioneCodificata}` +
          `&travelmode=walking`;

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
            🛍️ Mercato settimanale
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Il mercato settimanale di Santa Teresa Gallura.
          </p>
        </div>

        {/* MERCATO */}
        <div className="mt-8 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

          <h2 className="text-xl font-semibold">
            Mercato di Santa Teresa Gallura
          </h2>

          <div className="mt-4 space-y-3 text-sm leading-6 text-stone-600">

            <p>
              📅 <span className="font-semibold text-stone-900">
                Ogni giovedì
              </span>
            </p>

            <p>
              🕘 <span className="font-semibold text-stone-900">
                08:00 – 14:00
              </span>
            </p>

            <p>
              📍 Piazza Bruno Modesto
              <br />
              e Via Enrico Berlinguer
              <br />
              Santa Teresa Gallura
            </p>

          </div>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni(
                "Piazza Bruno Modesto, Santa Teresa Gallura"
              )
            }
            className="mt-5 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🚶 Indicazioni dalla tua posizione
          </button>

        </div>

        {/* COSA TROVARE */}
        <div className="mt-4 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">

          <h2 className="font-semibold">
            🧺 Cosa trovate
          </h2>

          <div className="mt-3 space-y-2 text-sm leading-6 text-stone-600">
            <p>🥕 Prodotti alimentari</p>
            <p>👕 Abbigliamento e altri prodotti</p>
            <p>🌿 Produttori agricoli</p>
          </div>

        </div>

        {/* NOTA */}
        <div className="mt-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">

          <h2 className="font-semibold">
            💡 Da sapere
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            In occasione di festività, eventi o particolari disposizioni
            comunali lo svolgimento del mercato potrebbe subire variazioni.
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