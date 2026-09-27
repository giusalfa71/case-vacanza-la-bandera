import Link from "next/link";

export default function AppartamentoBandera1Page() {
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
          <p className="text-xl font-bold uppercase tracking-[0.2em] text-sky-700">
  La Bandera Terrace
</p>

          <h1 className="mt-3 text-3xl font-semibold">
  La vacanza da vivere all&apos;aperto
</h1>

<div className="mt-6 space-y-4 text-lg leading-8 text-stone-600">
  <p>
    La terrazza e il giardino sono il cuore di questa casa: uno spazio dove
    fare colazione con calma, ritrovarsi dopo una giornata al mare o cenare
    all&apos;aperto nelle sere d&apos;estate.
  </p>

  <p>
    All&apos;interno, la zona giorno con cucina e le due camere da letto
    offrono tutto lo spazio per vivere il soggiorno con comodità e libertà.
    Fuori, il giardino e il barbecue invitano a rallentare e a godersi quei
    momenti semplici che fanno parte della vacanza.
  </p>
</div>

</div>

        <div className="mt-8 grid gap-3">

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🛏️</span>
            <h2 className="mt-3 font-semibold">
              1 camera matrimoniale
            </h2>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🛏️</span>
            <h2 className="mt-3 font-semibold">
              1 camera doppia
            </h2>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🚿</span>
            <h2 className="mt-3 font-semibold">
              1 bagno con doccia
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Bagno finestrato.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🍳</span>
            <h2 className="mt-3 font-semibold">
              Soggiorno-cucina
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Zona giorno con angolo cottura, pranzo e soggiorno.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">☀️</span>
            <h2 className="mt-3 font-semibold">
              Terrazza
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Ideale per pranzi e cene all&apos;aperto.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🌿</span>
            <h2 className="mt-3 font-semibold">
              Giardino con barbecue
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Patio con vista sul giardino e spazio attrezzato per barbecue.
            </p>
          </div>

        </div>

        <div className="mt-8 rounded-2xl bg-stone-100 p-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
            Codice Identificativo Nazionale
          </p>

          <p className="mt-2 font-semibold">
            CIN: IT090063C2000Q6685
          </p>
        </div>

        <p className="mt-10 text-center text-xs text-stone-400">
          La Bandera Terrace · Gallura Booking
        </p>

      </section>
    </main>
  );
}