import Link from "next/link";

export default function Energiabandera2Page() {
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
            Energia elettrica
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Per mantenere i costi del soggiorno il più possibile equi e
            trasparenti, l&apos;energia elettrica viene conteggiata in base al
            consumo effettivo dell&apos;appartamento.
          </p>
        </div>

        <div className="mt-8 grid gap-4">

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🔢</span>

            <h2 className="mt-3 text-lg font-semibold">
              Lettura del contatore
            </h2>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              Al vostro arrivo prenderemo insieme nota della lettura del
              contatore e faremo lo stesso alla partenza.
            </p>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              In questo modo pagherete semplicemente l&apos;energia che avrete
              realmente utilizzato durante il soggiorno.
            </p>
          </div>

          <div className="rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
            <span className="text-2xl">⚡</span>

            <h2 className="mt-3 text-lg font-semibold">
              Costo dell&apos;energia
            </h2>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              Il costo dell'energia elettrica è di 
  € 0,40 per kWh e l&apos;importo complessivo
  verrà calcolato al momento del check-out sulla base del consumo effettivo.
</p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🌿</span>

            <h2 className="mt-3 text-lg font-semibold">
              Un piccolo gesto che fa la differenza
            </h2>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              Vi invitiamo a utilizzare l&apos;energia in modo responsabile,
              evitando sprechi quando non necessari.
            </p>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              È un&apos;attenzione semplice che aiuta sia a contenere i
              consumi sia a rispettare l&apos;ambiente.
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