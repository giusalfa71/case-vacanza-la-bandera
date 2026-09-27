import Link from "next/link";

export default function Amici4Zampebandera2Page() {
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
            Amici a 4 zampe
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Amiamo moltissimo i nostri amici pelosi e comprendiamo perfettamente quanto facciano
            parte della famiglia e quanto sia bello poter condividere con loro
            anche i momenti di vacanza.
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <span className="text-2xl">🐾</span>

          <p className="mt-3 text-sm leading-7 text-stone-600">
            Ci dispiace però dovervi chiedere di non portarli con voi durante
            il soggiorno a La Bandera. Questa scelta nasce esclusivamente dalla
            necessità di poter garantire a tutti i nostri ospiti un ambiente
            accogliente e confortevole, anche a chi soffre di allergie o è
            particolarmente sensibile alla presenza di animali.
          </p>

          <p className="mt-4 text-sm leading-7 text-stone-600">
  Grazie di cuore per comprendere questa nostra scelta e per la vostra
  collaborazione. 🐾
</p>
        </div>

        <p className="mt-10 text-center text-xs text-stone-400">
          La Bandera Panorama · Gallura Booking
        </p>

      </section>
    </main>
  );
}