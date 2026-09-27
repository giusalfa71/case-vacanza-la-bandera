"use client";

import Link from "next/link";

export default function BancheAtmPostePage() {
  const apriIndicazioni = (
    destinazione: string,
    modalita: "driving" | "walking" = "walking"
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
            🏧 Banche, ATM e Poste
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Riferimenti utili per prelievi, servizi bancari
            e postali a Santa Teresa Gallura.
          </p>
        </div>

        {/* BANCO DI SARDEGNA */}
        <div className="mt-8 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

          <h2 className="text-lg font-semibold">
            🏦 Banco di Sardegna
          </h2>

          <p className="mt-1 text-sm text-stone-500">
            Filiale e ATM
          </p>

          <div className="mt-3 space-y-2 text-sm leading-6 text-stone-600">

            <p>
              📍 Via Nazionale 18
              <br />
              07028 Santa Teresa Gallura
            </p>

            <a
              href="tel:+390789754222"
              className="block font-medium text-sky-700"
            >
              📞 0789 754222
            </a>

          </div>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni(
                "Banco di Sardegna Via Nazionale 18 Santa Teresa Gallura"
              )
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🚶 Indicazioni dalla tua posizione
          </button>

        </div>

        {/* POSTE ITALIANE */}
        <div className="mt-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

          <h2 className="text-lg font-semibold">
            📮 Poste Italiane
          </h2>

          <p className="mt-1 text-sm text-stone-500">
            Ufficio postale
          </p>

          <div className="mt-3 space-y-2 text-sm leading-6 text-stone-600">

            <p>
              📍 Via Eleonora d&apos;Arborea 14
              <br />
              07028 Santa Teresa Gallura
            </p>

            <a
              href="tel:+390789755324"
              className="block font-medium text-sky-700"
            >
              📞 0789 755324
            </a>

          </div>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni(
                "Poste Italiane Via Eleonora d'Arborea 14 Santa Teresa Gallura"
              )
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🚶 Indicazioni dalla tua posizione
          </button>

          <a
            href="https://www.poste.it/uffici-postali"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🌐 Orari e servizi Poste Italiane
          </a>

        </div>

        {/* ATM */}
        <div className="mt-4 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">

          <h2 className="font-semibold">
            💳 Prelievi ATM
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Il Banco di Sardegna dispone di ATM presso la filiale
            di Via Nazionale 18.
          </p>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Per eventuali altri sportelli disponibili, consigliamo
            di utilizzare la ricerca ATM della propria banca.
          </p>

        </div>

        {/* NOTA */}
        <div className="mt-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">

          <h2 className="font-semibold">
            💡 Da sapere
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Orari degli sportelli e disponibilità dei servizi possono
            cambiare. Verificate le informazioni aggiornate prima
            di recarvi in filiale.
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