import Link from "next/link";

export default function CheckInPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white px-6 py-8 shadow-sm">

        <Link
          href="/"
          className="text-sm font-medium text-sky-700"
        >
          ← Torna alla Home
        </Link>

        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            CASE VACANZA LA BANDERA
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Check-in e Check-out
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Qui trovate le principali informazioni per organizzare al meglio il vostro
            arrivo e la partenza in modo semplice e veloce. 
          </p>
        </div>

        <div className="mt-8 grid gap-4">

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🔑</span>

            <h2 className="mt-3 text-lg font-semibold">
              Check-in
            </h2>

            <p className="mt-2 leading-7 text-stone-600">
              Il check-in è previsto a partire dalle ore 17:00.
            </p>

            <p className="mt-3 leading-7 text-stone-600">
              Vi chiediamo di comunicarci in anticipo l&apos;orario previsto
              di arrivo, così da poter organizzare al meglio la vostra
              accoglienza.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🌙</span>

            <h2 className="mt-3 text-lg font-semibold">
              Arrivi serali
            </h2>

            <p className="mt-2 leading-7 text-stone-600">
              Gli arrivi dopo le ore 22:00 devono essere concordati e
              confermati preventivamente dalla struttura e possono prevedere
              un supplemento.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🏠</span>

            <h2 className="mt-3 text-lg font-semibold">
              Al vostro arrivo
            </h2>

            <p className="mt-2 leading-7 text-stone-600">
              Al momento del check-in vi verranno consegnate le chiavi e
              saranno fornite le informazioni utili per il soggiorno.
            </p>

            <p className="mt-3 leading-7 text-stone-600">
              Verrà inoltre effettuata la lettura iniziale del contatore
              dell&apos;energia elettrica.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🧳</span>

            <h2 className="mt-3 text-lg font-semibold">
              Check-out
            </h2>

            <p className="mt-2 leading-7 text-stone-600">
              Il giorno della partenza l&apos;appartamento dovrà essere
              lasciato entro le ore 9:00.
            </p>

            <p className="mt-3 leading-7 text-stone-600">
              Verrà effettuata la lettura finale del contatore
              dell&apos;energia elettrica e saranno riconsegnate le chiavi.
            </p>
          </div>

        </div>

        <p className="mt-9 text-center text-xs text-stone-400">
          Case Vacanza La Bandera · Gallura Booking
        </p>

      </section>
    </main>
  );
}