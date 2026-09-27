"use client";

import Link from "next/link";

export default function DistributoriRicarichePage() {
  const apriIndicazioni = (
    destinazione: string,
    modalita: "driving" | "walking" = "driving"
  ) => {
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
          `&travelmode=${modalita}`;

        window.open(url, "_blank", "noopener,noreferrer");
      },

      () => {
        const destinazioneCodificata = encodeURIComponent(destinazione);

        const url =
          `https://www.google.com/maps/dir/?api=1` +
          `&destination=${destinazioneCodificata}` +
          `&travelmode=${modalita}`;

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
            ⛽ Distributori e ricariche elettriche
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Distributori di carburante e punti di ricarica per auto
            elettriche a Santa Teresa Gallura e nelle vicinanze.
          </p>
        </div>

        {/* DISTRIBUTORI */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold">
            ⛽ Distributori di carburante
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Selezionate il distributore per ottenere le indicazioni
            direttamente dalla posizione in cui vi trovate.
          </p>
        </div>

        {/* Q8 */}
        <div className="mt-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <h3 className="text-lg font-semibold">
            Q8
          </h3>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            📍 Santa Teresa Gallura
          </p>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni("Q8 Santa Teresa Gallura")
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🚗 Indicazioni dalla tua posizione
          </button>
        </div>

        {/* ENILIVE */}
        <div className="mt-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <h3 className="text-lg font-semibold">
            Eni / Enilive
          </h3>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            📍 Santa Teresa Gallura
          </p>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni("Enilive Santa Teresa Gallura")
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🚗 Indicazioni dalla tua posizione
          </button>
        </div>

        {/* RICARICHE ELETTRICHE */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold">
            🔌 Ricariche auto elettriche
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Cercate i punti di ricarica disponibili a Santa Teresa
            Gallura e nelle vicinanze.
          </p>
        </div>

        {/* RICERCA COLONNINE */}
        <div className="mt-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <h3 className="text-lg font-semibold">
            ⚡ Colonnine di ricarica
          </h3>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            La disponibilità dei punti di ricarica può variare.
            Utilizzate la mappa per individuare le colonnine più
            comode rispetto alla vostra posizione.
          </p>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni(
                "ricarica auto elettrica Santa Teresa Gallura"
              )
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            📍 Cerca punti di ricarica
          </button>
        </div>

        {/* NOTA */}
        <div className="mt-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            💡 Da sapere
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Orari dei distributori e disponibilità delle colonnine
            possono variare. Verificate sempre le informazioni
            aggiornate prima di partire.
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