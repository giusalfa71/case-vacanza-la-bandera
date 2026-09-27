import Link from "next/link";

export default function EsternoBandera2Page() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white px-6 py-8 shadow-sm">

        {/* TORNA ALL'APPARTAMENTO */}
        <Link
          href="/appartamenti/bandera2"
          className="text-sm font-medium text-sky-700"
        >
          ← Torna a La Bandera Panorama
        </Link>

        {/* INTESTAZIONE */}
        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            CASE VACANZA LA BANDERA
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Esterno
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Informazioni sul balcone e sulla vista panoramica di
            La Bandera Panorama.
          </p>
        </div>

        {/* BALCONE */}
        <div className="mt-8 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <div className="text-2xl">
            🌿
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            Il balcone
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            L&apos;appartamento dispone di un balcone esterno che offre
            uno spazio piacevole per affacciarsi e godersi l&apos;atmosfera
            di Santa Teresa Gallura.
          </p>
        </div>

        {/* VISTA */}
        <div className="mt-5 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
          <div className="text-2xl">
            🌅
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            Vista panoramica sul paese
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Dal balcone è possibile ammirare una piacevole vista su
            Santa Teresa Gallura e sull&apos;abitato circostante.
          </p>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            La posizione rialzata permette di osservare il paese dall&apos;alto
            e rappresenta uno degli elementi caratteristici di
            La Bandera Panorama.
          </p>
        </div>

        {/* USO DELLO SPAZIO */}
        <div className="mt-5 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <div className="text-2xl">
            ☀️
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            Vivere lo spazio esterno
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Il balcone è uno spazio semplice e piacevole da utilizzare
            durante il soggiorno, soprattutto nelle ore più fresche della
            giornata.
          </p>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            È ideale per affacciarsi al mattino, rilassarsi al rientro dal mare
            o godersi l&apos;aria della sera.
          </p>
        </div>

        {/* ATTENZIONE */}
        <div className="mt-5 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            💡 Da ricordare
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Durante l&apos;uso del balcone vi chiediamo di rispettare la
            tranquillità del condominio e gli orari di silenzio previsti
            dalle regole della casa.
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