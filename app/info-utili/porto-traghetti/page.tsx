"use client";

import Link from "next/link";

export default function PortoTraghettiPage() {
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
          `&travelmode=driving`;

        window.open(url, "_blank", "noopener,noreferrer");
      },

      () => {
        const destinazioneCodificata = encodeURIComponent(destinazione);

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
            ⛴️ Porto e traghetti
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Informazioni utili per raggiungere Bonifacio in Corsica
            e l&apos;Isola di La Maddalena.
          </p>
        </div>

        {/* BONIFACIO */}
        <div className="mt-8 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">

          <p className="text-sm font-medium uppercase tracking-wide text-sky-700">
            Corsica
          </p>

          <h2 className="mt-2 text-xl font-semibold">
            🇫🇷 Santa Teresa → Bonifacio
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Il traghetto parte direttamente dal porto di
            Santa Teresa Gallura.
          </p>

          <div className="mt-4 rounded-xl bg-white p-4 ring-1 ring-sky-100">
            <p className="font-semibold">
              ⛴️ Porto passeggeri
            </p>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              📍 Banchina La Punzesa
              <br />
              Santa Teresa Gallura
            </p>

            <a
              href="tel:+390789751449"
              className="mt-2 block text-sm font-medium text-sky-700"
            >
              📞 Biglietteria: 0789 751449
            </a>
          </div>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni(
                "Porto Passeggeri Banchina La Punzesa, Santa Teresa Gallura"
              )
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-sky-200 transition hover:bg-sky-100"
          >
            🚗 Indicazioni per il porto
          </button>

          <a
            href="https://www.moby.it/rotte/traghetti-corsica/santa-teresa-bonifacio-santa-teresa/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-xl bg-white px-4 py-3 text-center font-semibold text-sky-700 ring-1 ring-sky-200 transition hover:bg-sky-100"
          >
            ⛴️ MOBY · Orari e prenotazioni
          </a>
        </div>

        {/* DOCUMENTI */}
        <div className="mt-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            🪪 Prima di partire per la Corsica
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Tutti i passeggeri, compresi i minori, devono presentarsi
            all&apos;imbarco con un documento d&apos;identità in corso
            di validità e in originale.
          </p>
        </div>

        {/* LA MADDALENA */}
        <div className="mt-6 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">

          <p className="text-sm font-medium uppercase tracking-wide text-sky-700">
            Arcipelago di La Maddalena
          </p>

          <h2 className="mt-2 text-xl font-semibold">
            🏝️ Palau → La Maddalena
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Per raggiungere La Maddalena in traghetto occorre
            raggiungere prima il porto di Palau.
          </p>

          <div className="mt-4 rounded-xl bg-white p-4 ring-1 ring-sky-100">
            <p className="font-semibold">
              ⛴️ Porto di Palau
            </p>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              📍 Piazza del Molo
              <br />
              07020 Palau
            </p>

            <a
              href="tel:+390789709228"
              className="mt-2 block text-sm font-medium text-sky-700"
            >
              📞 Biglietteria Delcomar: 0789 709228
            </a>
          </div>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni(
                "Terminal Traghetti Piazza del Molo, Palau, Sardegna"
              )
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-sky-200 transition hover:bg-sky-100"
          >
            🚗 Indicazioni per il porto di Palau
          </button>

          <a
            href="https://delcomar.it/la-maddalena-palau/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-xl bg-white px-4 py-3 text-center font-semibold text-sky-700 ring-1 ring-sky-200 transition hover:bg-sky-100"
          >
            ⛴️ DELCOMAR · Orari
          </a>

          <a
            href="https://booking.delcomar.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-xl bg-white px-4 py-3 text-center font-semibold text-sky-700 ring-1 ring-sky-200 transition hover:bg-sky-100"
          >
            🎟️ DELCOMAR · Biglietti
          </a>

        </div>

        {/* NOTA */}
        <div className="mt-6 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <h2 className="font-semibold">
            💡 Prima di partire
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Orari, frequenze e condizioni di imbarco possono cambiare
            durante l&apos;anno. Verificate sempre le informazioni
            aggiornate direttamente sul sito della compagnia.
          </p>
        </div>

        <p className="mt-9 text-center text-xs text-stone-400">
          Case Vacanza La Bandera · Gallura Booking
        </p>

      </section>
    </main>
  );
}