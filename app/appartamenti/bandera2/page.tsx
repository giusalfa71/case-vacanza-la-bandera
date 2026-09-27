import Image from "next/image";
import Link from "next/link";

const sezioni = [
  {
    icona: "🏠",
    titolo: "L'appartamento",
    descrizione: "Descrizione, composizione e caratteristiche della casa.",
    href: "/appartamenti/bandera2/appartamento",
  },
  {
    icona: "❄️",
    titolo: "Aria condizionata",
    descrizione: "Come utilizzare correttamente climatizzazione e telecomando.",
    href: "/appartamenti/bandera2/aria-condizionata",
  },
  {
    icona: "🛎️",
    titolo: "Assistenza",
    descrizione: "Contatti utili e informazioni in caso di necessità.",
    href: "/appartamenti/bandera2/assistenza",
  },
  {
    icona: "🛏️",
    titolo: "Biancheria",
    descrizione: "Informazioni sulla biancheria da letto e da bagno.",
    href: "/appartamenti/bandera2/biancheria",
  },
  {
    icona: "🍽️",
    titolo: "Dotazioni",
    descrizione: "Elettrodomestici, cucina e dotazioni disponibili in casa.",
    href: "/appartamenti/bandera2/dotazioni",
  },
  {
    icona: "⚡",
    titolo: "Energia",
    descrizione: "Informazioni sui consumi elettrici durante il soggiorno.",
    href: "/appartamenti/bandera2/energia",
  },
  {
    icona: "🌅",
    titolo: "Esterno",
    descrizione: "Balcone e vista panoramica sul paese.",
    href: "/appartamenti/bandera2/esterno",
  },
  {
    icona: "♻️",
    titolo: "Raccolta differenziata",
    descrizione: "Come separare e conferire correttamente i rifiuti.",
    href: "/appartamenti/bandera2/raccolta-differenziata",
  },
  {
    icona: "📋",
    titolo: "Regole della casa",
    descrizione: "Le principali regole da rispettare durante il soggiorno.",
    href: "/appartamenti/bandera2/regole",
  },
  {
    icona: "🐾",
    titolo: "Amici a 4 zampe",
    descrizione: "Informazioni relative alla presenza di animali.",
    href: "/appartamenti/bandera2/amici4zampe",
  },
];

export default function Bandera2Page() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white shadow-sm">

        {/* FOTO PRINCIPALE */}
        <div className="relative h-72 w-full">
          <Image
            src="/bandera2.webp"
            alt="La Bandera Panorama"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
          />

          {/* SFUMATURA FOTO */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          {/* TITOLO SOPRA FOTO */}
          <div className="absolute bottom-0 left-0 p-6 text-white">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em]">
              Case Vacanza La Bandera
            </p>

            <h1 className="text-4xl font-bold tracking-wide">
              La Bandera Panorama
            </h1>
          </div>
        </div>

        <div className="px-6 pb-10 pt-6">

          {/* TORNA AGLI APPARTAMENTI */}
          <Link
            href="/appartamenti"
            className="text-sm font-medium text-sky-700"
          >
            ← Torna agli appartamenti
          </Link>

          {/* INTRODUZIONE */}
          <div className="mt-7">
            <h2 className="text-2xl font-semibold">
              Benvenuti a La Bandera Panorama
            </h2>

            <p className="mt-3 leading-7 text-stone-600">
              In questa sezione trovate tutte le informazioni utili per
              conoscere l&apos;appartamento e organizzare il vostro soggiorno
              in modo semplice e tranquillo.
            </p>
          </div>

          {/* RIQUADRO DESCRITTIVO */}
          <div className="mt-6 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
            <div className="text-2xl">
              🌅
            </div>

            <h2 className="mt-3 text-xl font-semibold">
              Un appartamento con vista sul paese
            </h2>

            <p className="mt-3 text-sm leading-6 text-stone-600">
              Trilocale con due camere da letto, bagno finestrato con doccia,
              zona giorno con angolo cottura, pranzo e soggiorno.
              Dal balcone si gode di una piacevole vista panoramica
              su Santa Teresa Gallura.
            </p>
          </div>

          {/* SEZIONI APPARTAMENTO */}
          <div className="mt-9">
            <h2 className="text-2xl font-semibold">
              Informazioni sull&apos;appartamento
            </h2>

            <div className="mt-5 overflow-hidden rounded-2xl bg-stone-50 ring-1 ring-stone-200">
              {sezioni.map((sezione, index) => (
                <Link
                  key={sezione.href}
                  href={sezione.href}
                  className={`flex items-center justify-between gap-4 px-5 py-5 transition hover:bg-stone-100 ${
                    index !== sezioni.length - 1
                      ? "border-b border-stone-200"
                      : ""
                  }`}
                >
                  <div className="flex min-w-0 gap-4">
                    <div className="shrink-0 text-2xl">
                      {sezione.icona}
                    </div>

                    <div className="min-w-0">
                      <p className="font-semibold text-stone-900">
                        {sezione.titolo}
                      </p>

                      <p className="mt-1 text-sm leading-5 text-stone-500">
                        {sezione.descrizione}
                      </p>
                    </div>
                  </div>

                  <span
                    className="shrink-0 text-2xl font-light text-sky-600"
                    aria-hidden="true"
                  >
                    ›
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* CHECK-IN E CHECK-OUT */}
          <div className="mt-8">
            <Link
              href="/check-in"
              className="block rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100 transition hover:bg-sky-100"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-2xl">
                    🔑
                  </div>

                  <h2 className="mt-3 text-xl font-semibold">
                    Check-in e Check-out
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    Orari e informazioni utili per organizzare arrivo
                    e partenza.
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

          {/* FOOTER */}
          <p className="mt-9 text-center text-xs text-stone-400">
            Case Vacanza La Bandera · Gallura Booking
          </p>

        </div>
      </section>
    </main>
  );
}