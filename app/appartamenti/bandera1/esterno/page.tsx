import Link from "next/link";

export default function EsternoBandera1Page() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white px-6 py-8 shadow-sm">

        <Link
          href="/appartamenti/bandera1"
          className="text-sm font-medium text-sky-700"
        >
          ← Torna a La Bandera Terrace
        </Link>

        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            La Bandera Terrace
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Esterno
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Gli spazi esterni di La Bandera Terrace sono pensati per godersi al meglio
            il soggiorno all&apos;aria aperta.
          </p>
        </div>

        <div className="mt-8 grid gap-4">

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">☀️</span>
            <h2 className="mt-3 text-lg font-semibold">
              Terrazza
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              La Bandera Terrace dispone di una terrazza attrezzata, affacciata sul
              giardino, ideale per rilassarsi e per pranzi e cene
              all&apos;aperto.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🌳</span>
            <h2 className="mt-3 text-lg font-semibold">
              Giardino
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              L&apos;appartamento dispone di uno spazio esterno con giardino,
              dove trascorrere piacevoli momenti di relax durante il soggiorno.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🔥</span>
            <h2 className="mt-3 text-lg font-semibold">
              Barbecue
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Nel giardino è disponibile una griglia per barbecue, che potrete
              utilizzare per preparare pranzi e cene all&apos;aperto.
            </p>
          </div>

          <div className="rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
            <span className="text-2xl">🙏</span>
            <h2 className="mt-3 text-lg font-semibold">
              Un piccolo riguardo
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Dopo l&apos;utilizzo del barbecue vi chiediamo gentilmente di
              lasciarlo pulito e in ordine.
            </p>
          </div>

        </div>

        <p className="mt-10 text-center text-xs text-stone-400">
          La Bandera Terrace · Gallura Booking
        </p>

      </section>
    </main>
  );
}