"use client";

import Link from "next/link";

export default function TrasportiPage() {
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

        <Link
          href="/info-utili"
          className="text-sm font-medium text-sky-700"
        >
          ← Torna a Info Utili
        </Link>

        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            CASE VACANZA LA BANDERA
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            🚌 Autobus e navette
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Collegamenti utili per muoversi da Santa Teresa Gallura
            e raggiungere le principali località della zona.
          </p>
        </div>

        {/* FERMATA */}
        <div className="mt-8 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <h2 className="text-lg font-semibold">
            🚏 Fermata autobus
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
                "Stazione Bus Piazza Bruno Modesto, Santa Teresa Gallura"
              )
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🚶 Indicazioni dalla tua posizione
          </button>
        </div>

        {/* SPIAGGE */}
        <div className="mt-4 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
          <h2 className="text-lg font-semibold">
            🏖️ Collegamenti per le spiagge
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Durante la stagione sono disponibili collegamenti verso
            alcune spiagge della zona, tra cui Capo Testa,
            La Marmorata e Baia Santa Reparata.
          </p>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Frequenze, fermate e periodi di servizio possono cambiare:
            verificate sempre le informazioni aggiornate prima di partire.
          </p>
        </div>

        {/* ARST */}
        <div className="mt-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <h2 className="text-lg font-semibold">
            🚌 ARST
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Trasporto pubblico regionale e collegamenti extraurbani.
          </p>

          <a
            href="https://www.arst.sardegna.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-xl bg-white px-4 py-3 text-center font-semibold text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🌐 ARST · Orari e collegamenti
          </a>
        </div>

        {/* SARDABUS */}
        <div className="mt-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <h2 className="text-lg font-semibold">
            🚌 Sardabus
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Collegamenti in autobus da e per Santa Teresa Gallura.
          </p>

          <a
            href="https://www.sardabus.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-xl bg-white px-4 py-3 text-center font-semibold text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🌐 Sardabus · Orari e collegamenti
          </a>
        </div>

        {/* TURMO TRAVEL */}
        <div className="mt-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <h2 className="text-lg font-semibold">
            🚌 Turmo Travel
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Collegamenti e servizi autobus in Sardegna.
          </p>

          <a
            href="https://www.gruppoturmotravel.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-xl bg-white px-4 py-3 text-center font-semibold text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🌐 Turmo Travel · Orari e collegamenti
          </a>
        </div>

        {/* NOTA */}
        <div className="mt-6 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            💡 Prima di partire
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Gli orari possono variare tra estate e inverno e possono
            subire modifiche. Per questo consigliamo di consultarli
            direttamente sul sito dell&apos;operatore prima di partire.
          </p>
        </div>

        <p className="mt-9 text-center text-xs text-stone-400">
          Case Vacanza La Bandera · Gallura Booking
        </p>

      </section>
    </main>
  );
}