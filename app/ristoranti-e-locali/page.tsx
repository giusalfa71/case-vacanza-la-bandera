import Link from "next/link";

const locali = [
  {
    categoria: "Ristoranti",
    items: [
      {
        nome: "PeMa Ristorante",
        href: "/ristoranti-e-locali/pema-ristorante",
        tipo: "Cucina sarda contemporanea · Pesce · Brace",
        prezzo: "40–80 €",
      },
      {
        nome: "LaVista Restaurant",
        href: "/ristoranti-e-locali/lavista-restaurant",
        tipo: "Cucina italiana e sarda · Gourmet · Vista mare",
        prezzo: "40–70 €",
      },
      {
        nome: "Ristorante Da Thomas",
        href: "/ristoranti-e-locali/ristorante-da-thomas",
        tipo: "Cucina sarda · Pesce · Cruditè · Carne",
        prezzo: "40–90 €",
      },
      {
        nome: "Ristorante Marinaro",
        href: "/ristoranti-e-locali/ristorante-marinaro",
        tipo: "Cucina sarda e gallurese · Pesce",
        prezzo: "30–70 €",
      },
      {
        nome: "Stella Marina",
        href: "/ristoranti-e-locali/stella-marina",
        tipo: "Trattoria di mare · Pesce fresco",
        prezzo: "20–40 €",
      },
    ],
  },

  {
    categoria: "Pizzerie",
    items: [
      {
        nome: "Pizzeria Da Flowers",
        href: "/ristoranti-e-locali/pizzeria-da-flowers",
        tipo: "Pizza · Cucina italiana · Asporto",
        prezzo: "10–20 €",
      },
      {
        nome: "Pizzeria La Lucciola",
        href: "/ristoranti-e-locali/pizzeria-la-lucciola",
        tipo: "Pizza al taglio · Asporto",
        prezzo: "1–10 €",
      },
    ],
  },

  {
    categoria: "Agriturismi",
    items: [
      {
        nome: "Agriturismo La Valletta",
        href: "/ristoranti-e-locali/agriturismo-la-valletta",
        tipo: "Cucina sarda e gallurese · Menu tradizionale",
        prezzo: "40–50 €",
      },
      {
        nome: "Agriturismo Li Nalboni",
        href: "/ristoranti-e-locali/agriturismo-li-nalboni",
        tipo: "Cucina gallurese · Prodotti biologici",
        prezzo: "40–50 €",
      },
    ],
  },

  {
    categoria: "Caffè, bistrot e locali",
    items: [
      {
        nome: "Canne al Vento Cafè",
        href: "/ristoranti-e-locali/canne-al-vento-cafe",
        tipo: "Cafè · Colazione · Aperitivo · Cocktail",
        prezzo: "1–10 €",
      },
      {
        nome: "Scimù Cafè Bistrot",
        href: "/ristoranti-e-locali/scimu-cafe-bistrot",
        tipo: "Cafè bistrot · Colazione · Aperitivo",
        prezzo: "1–10 €",
      },
      {
        nome: "Su’ Eden",
        href: "/ristoranti-e-locali/su-eden",
        tipo: "Cocktail bar · Aperitivo · Vista panoramica",
        prezzo: "10–20 €",
      },
      {
        nome: "Sea Lounge Cala Spinosa",
        href: "/ristoranti-e-locali/sea-lounge-cala-spinosa",
        tipo: "Pesce · Mediterranea · Bar · Vista mare",
        prezzo: "10–60 €",
      },
    ],
  },

  {
    categoria: "Gastronomia e asporto",
    items: [
      {
        nome: "Vico Food 3.0",
        href: "/ristoranti-e-locali/vico-food-3-0",
        tipo: "Gastronomia · Hamburgeria · Asporto",
        prezzo: "10–20 €",
      },
    ],
  },

  {
    categoria: "Enoteche",
    items: [
      {
        nome: "Enoteca La Bottega",
        href: "/ristoranti-e-locali/enoteca-la-bottega",
        tipo: "Enoteca · Prodotti tipici sardi · Taglieri",
        prezzo: "10–20 €",
      },
      {
        nome: "Shardana Enoteca",
        href: "/ristoranti-e-locali/shardana-enoteca",
        tipo: "Enoteca · Salumeria · Prodotti tipici sardi",
        prezzo: "20–30 €",
      },
    ],
  },

  {
    categoria: "Gelaterie",
    items: [
      {
        nome: "G’ala Gelateria",
        href: "/ristoranti-e-locali/gala-gelateria",
        tipo: "Gelateria artigianale · Crepes · Dolci",
        prezzo: "1–10 €",
      },
      {
        nome: "Onda Gelateria Artigianale",
        href: "/ristoranti-e-locali/onda-gelateria-artigianale",
        tipo: "Gelateria artigianale · Caffetteria",
        prezzo: "1–10 €",
      },
    ],
  },
];

export default function RistorantiELocaliPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white px-6 py-8 shadow-sm">

        {/* TORNA ALLA HOME */}
        <Link
          href="/"
          className="text-sm font-medium text-sky-700"
        >
          ← Torna alla Home
        </Link>

        {/* TITOLO */}
        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            CASE VACANZA LA BANDERA
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Ristoranti e locali
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Qualche idea per mangiare, bere qualcosa e vivere
            Santa Teresa Gallura anche a tavola.
          </p>
        </div>

        {/* ELENCO PER CATEGORIA */}
        <div className="mt-9 space-y-9">
          {locali.map((sezione) => (
            <div key={sezione.categoria}>
              <h2 className="mb-5 text-2xl font-semibold">
                {sezione.categoria}
              </h2>

              <div className="overflow-hidden rounded-2xl bg-stone-50 ring-1 ring-stone-200">
                {sezione.items.map((locale, index) => (
                  <Link
                    key={locale.href}
                    href={locale.href}
                    className={`flex items-center justify-between gap-4 px-5 py-5 transition hover:bg-stone-100 ${
                      index !== sezione.items.length - 1
                        ? "border-b border-stone-200"
                        : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-stone-900">
                        {locale.nome}
                      </p>

                      <p className="mt-1 text-sm leading-5 text-stone-500">
                        {locale.tipo}
                      </p>

                      <p className="mt-2 text-sm font-medium text-stone-700">
                        💶 {locale.prezzo} a persona
                      </p>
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
          ))}
        </div>

        {/* NOTA PREZZI */}
        <div className="mt-9 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
          <h2 className="font-semibold">
            💶 Prezzi
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            I prezzi indicati sono range orientativi a persona rilevati online
            e possono variare in base al periodo, al menu scelto e alle consumazioni.
          </p>
        </div>

        {/* CONSIGLIO */}
        <div className="mt-5 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            💡 Un consiglio
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Nei periodi di maggiore affluenza è consigliabile prenotare
            in anticipo, soprattutto per la cena.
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