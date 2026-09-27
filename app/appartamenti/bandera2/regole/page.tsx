import Link from "next/link";

export default function Regolebandera2Page() {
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
            Regole della casa
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Per garantire a tutti un soggiorno piacevole e nel rispetto della
            tranquillità degli altri ospiti e dei nostri vicini, vi chiediamo
            gentilmente di osservare alcune semplici regole.
          </p>
        </div>

        <div className="mt-8 grid gap-4">

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🚭</span>

            <h2 className="mt-3 text-lg font-semibold">
              Non fumatori
            </h2>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              Non è consentito fumare all&apos;interno dell&apos;appartamento.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🎉</span>

            <h2 className="mt-3 text-lg font-semibold">
              Feste ed eventi
            </h2>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              Non è consentito organizzare feste o eventi all&apos;interno
              dell&apos;appartamento e negli spazi di pertinenza.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🌙</span>

            <h2 className="mt-3 text-lg font-semibold">
              Ore di silenzio
            </h2>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              Per rispettare la tranquillità di tutti, vi chiediamo di limitare
              rumori e schiamazzi, in particolare durante le ore di silenzio,
              dalle 23:00 alle 08:00.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🐾</span>

            <h2 className="mt-3 text-lg font-semibold">
              Amici a 4 zampe
            </h2>

            <p className="mt-2 text-sm leading-6 text-stone-600">
              Come indicato nella sezione dedicata, pur amando moltissimo gli
              animali, al momento non possiamo accoglierli nei nostri
              appartamenti.
            </p>
          </div>

        </div>

        <div className="mt-8 rounded-2xl bg-sky-50 p-6 text-center ring-1 ring-sky-200">
  <span className="text-2xl">💙</span>

  <p className="mt-3 text-base font-medium leading-7 text-stone-800">
    Grazie per la vostra collaborazione!
  </p>

  <p className="mt-2 text-sm leading-6 text-stone-600">
    Sono piccole attenzioni che ci aiutano a garantire a tutti
    un soggiorno piacevole, sereno e rispettoso. 😊
  </p>
</div>

        <p className="mt-10 text-center text-xs text-stone-400">
          La Bandera Panorama · Gallura Booking
        </p>

      </section>
    </main>
  );
}