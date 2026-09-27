"use client";

import Link from "next/link";

export default function FarmaciaAssistenzaPage() {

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
            💊 Farmacia e assistenza sanitaria
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            I principali riferimenti sanitari utili durante il soggiorno
            a Santa Teresa Gallura.
          </p>
        </div>

        {/* FARMACIA */}
        <div className="mt-8 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

          <h2 className="text-lg font-semibold">
            💊 Farmacia Bulciolu
          </h2>

          <div className="mt-3 space-y-2 text-sm leading-6 text-stone-600">

            <p>
              📍 Piazza San Vittorio 2
              <br />
              07028 Santa Teresa Gallura
            </p>

            <a
              href="tel:+390789754365"
              className="block font-medium text-sky-700"
            >
              📞 0789 754365
            </a>

          </div>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni(
                "Farmacia Bulciolu, Piazza San Vittorio 2, Santa Teresa Gallura"
              )
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🚗 Indicazioni stradali
          </button>

          <a
            href="https://www.farmaciabulciolu.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-center text-sm font-medium text-sky-700"
          >
            🌐 Sito della farmacia
          </a>

        </div>

        {/* CONTINUITÀ ASSISTENZIALE */}
        <div className="mt-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">

          <h2 className="text-lg font-semibold">
            🩺 Continuità Assistenziale
          </h2>

          <p className="mt-1 text-sm text-stone-500">
            Ex Guardia Medica
          </p>

          <div className="mt-3 space-y-2 text-sm leading-6 text-stone-600">

            <p>
              📍 Via Carlo Felice 112
              <br />
              Santa Teresa Gallura
            </p>

            <a
              href="tel:116117"
              className="block font-semibold text-sky-700"
            >
              📞 116117
            </a>

          </div>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni(
                "Via Carlo Felice 112, Santa Teresa Gallura"
              )
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
          >
            🚗 Indicazioni stradali
          </button>

          <a
            href="https://www.aslgallura.it/servizio/guardie-mediche-e-turistiche/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-center text-sm font-medium text-sky-700"
          >
            🕘 Consulta informazioni e orari aggiornati
          </a>

        </div>

        {/* GUARDIA MEDICA TURISTICA */}
        <div className="mt-4 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">

          <h2 className="text-lg font-semibold">
            🧳 Guardia Medica Turistica
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Servizio sanitario stagionale dedicato ai cittadini
            non residenti.
          </p>

          <div className="mt-3 space-y-2 text-sm leading-6 text-stone-600">

            <p>
              📍 Via Carlo Felice
              <br />
              Santa Teresa Gallura
            </p>

            <a
              href="tel:116117"
              className="block font-semibold text-sky-700"
            >
              📞 116117
            </a>

          </div>

          <button
            type="button"
            onClick={() =>
              apriIndicazioni(
                "Via Carlo Felice, Santa Teresa Gallura"
              )
            }
            className="mt-4 block w-full rounded-xl bg-white px-4 py-3 text-center font-medium text-sky-700 ring-1 ring-sky-200 transition hover:bg-sky-100"
          >
            🚗 Indicazioni stradali
          </button>

          <a
            href="https://www.aslgallura.it/servizio/guardie-turistiche/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-center text-sm font-medium text-sky-700"
          >
            🕘 Verifica servizio e orari aggiornati
          </a>

        </div>

        {/* 116117 */}
        <div className="mt-6 rounded-2xl bg-green-50 p-5 ring-1 ring-green-200">

          <h2 className="text-lg font-semibold">
            📞 Assistenza sanitaria non urgente
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Per informazioni e assistenza sanitaria non urgente
            è disponibile il Numero Europeo 116117.
          </p>

          <a
            href="tel:116117"
            className="mt-4 block rounded-xl bg-white px-4 py-3 text-center text-lg font-semibold text-green-800 ring-1 ring-green-200"
          >
            📞 Chiama 116117
          </a>

        </div>

        {/* EMERGENZE */}
        <div className="mt-4 rounded-2xl bg-red-50 p-5 ring-1 ring-red-200">

          <h2 className="text-lg font-semibold text-red-900">
            🚨 Emergenze
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-700">
            In caso di emergenza chiamare il Numero Unico Europeo
            di emergenza.
          </p>

          <a
            href="tel:112"
            className="mt-4 block rounded-xl bg-white px-4 py-3 text-center text-xl font-bold text-red-700 ring-1 ring-red-200"
          >
            📞 112
          </a>

        </div>

        {/* NOTA */}
        <div className="mt-6 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">

          <h2 className="font-semibold">
            🕘 Da sapere
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Turni, orari e servizi sanitari stagionali possono cambiare.
            Utilizzate i collegamenti ufficiali ASL per verificare
            le informazioni aggiornate.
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