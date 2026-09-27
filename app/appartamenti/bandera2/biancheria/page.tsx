import Link from "next/link";

export default function Biancheriabandera2Page() {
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
            Biancheria da letto e da bagno
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            La biancheria da letto e gli asciugamani non sono inclusi nel
            prezzo del soggiorno.
          </p>
        </div>

        <div className="mt-8 grid gap-4">

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🛏️</span>
            <h2 className="mt-3 text-lg font-semibold">
              Noleggio biancheria
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Su richiesta possiamo fornirvi la biancheria da letto e il set
              da bagno, con un supplemento.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🧳</span>
            <h2 className="mt-3 text-lg font-semibold">
              Biancheria personale
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Se preferite, potete portare comodamente da casa la vostra
              biancheria da letto e da bagno.
            </p>
          </div>

          <div className="rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
            <span className="text-2xl">💶</span>
            <h2 className="mt-3 text-lg font-semibold">
              Costi del servizio
            </h2>

            <div className="mt-3 space-y-2 text-sm leading-6 text-stone-700">
              <p>
                Letto matrimoniale: <strong>€60</strong>
              </p>
              <p>
                Letto singolo: <strong>€30</strong>
              </p>
            </div>

            <p className="mt-3 text-sm leading-6 text-stone-600">
              Il servizio comprende la biancheria da letto e il relativo set
              da bagno ed è riferito a una settimana di soggiorno.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">📩</span>
            <h2 className="mt-3 text-lg font-semibold">
              Prenotazione del servizio
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Se desiderate usufruire del servizio di noleggio, vi chiediamo di
              comunicarcelo prima del vostro arrivo, così potremo organizzare
              tutto in anticipo e farvi trovare la biancheria pronta.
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