import Link from "next/link";

export default function Dotazionibandera2Page() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white px-6 py-8 shadow-sm">

        <Link
          href="/appartamenti/bandera2"
          className="text-sm font-medium text-sky-700"
        >
          ← Torna a La Bandera Panorama
        </Link>

        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            La Bandera Panorama
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Dotazioni ed elettrodomestici
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Per garantirvi un soggiorno comodo e indipendente, l&apos;appartamento
            mette a vostra disposizione i seguenti servizi e accessori.
          </p>
        </div>

        <div className="mt-8 grid gap-4">

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🍳</span>
            <h2 className="mt-3 text-lg font-semibold">
              Cucina e angolo cottura
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              L&apos;appartamento dispone di piano cottura a gas, forno elettrico,
              forno a microonde e frigorifero con celletta freezer.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">☕</span>
            <h2 className="mt-3 text-lg font-semibold">
              Caffè e tè
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              A disposizione una macchina da caffè e tutto il necessario per
              la preparazione di tè e caffè.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🍽️</span>
            <h2 className="mt-3 text-lg font-semibold">
              Stoviglie e utensili
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Troverete pentole, padelle, piatti, posate e i principali
              utensili necessari per cucinare e consumare i pasti in autonomia.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">❄️</span>
            <h2 className="mt-3 text-lg font-semibold">
              Comfort e climatizzazione
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              L&apos;appartamento è dotato di aria condizionata e riscaldamento.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🧺</span>
            <h2 className="mt-3 text-lg font-semibold">
              Lavanderia
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Sono disponibili lavatrice e stendibiancheria.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">📺</span>
            <h2 className="mt-3 text-lg font-semibold">
              Intrattenimento
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Televisore a disposizione degli ospiti.
            </p>
          </div>

        </div>

        <p className="mt-10 text-center text-xs text-stone-400">
          La Bandera Panorama · Gallura Booking
        </p>

      </section>
    </main>
  );
}