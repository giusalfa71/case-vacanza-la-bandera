import Link from "next/link";

export default function AppartamentoBandera2Page() {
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
            L&apos;appartamento
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Tutte le principali informazioni su La Bandera Panorama,
            la disposizione degli ambienti e le caratteristiche della casa.
          </p>
        </div>

        {/* DESCRIZIONE */}
        <div className="mt-8 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <div className="text-2xl">
            🏠
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            La Bandera Panorama
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Trilocale con splendida vista sul paese, composto da due camere
            da letto, bagno finestrato con doccia e zona giorno con angolo
            cottura, pranzo e soggiorno.
          </p>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Il balcone offre una piacevole vista panoramica su Santa Teresa
            Gallura ed è uno degli elementi caratteristici dell&apos;appartamento.
          </p>
        </div>

        {/* COMPOSIZIONE */}
        <div className="mt-5 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <div className="text-2xl">
            🛏️
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            Composizione
          </h2>

          <div className="mt-4 space-y-3 text-sm leading-6 text-stone-600">
            <p>
              <span className="font-semibold text-stone-800">
                Camera matrimoniale
              </span>
              <br />
              Una camera con letto matrimoniale e spazio per riporre
              abiti e bagagli.
            </p>

            <p>
              <span className="font-semibold text-stone-800">
                Camera doppia
              </span>
              <br />
              Seconda camera con due posti letto.
            </p>

            <p>
              <span className="font-semibold text-stone-800">
                Bagno
              </span>
              <br />
              Bagno finestrato con doccia.
            </p>

            <p>
              <span className="font-semibold text-stone-800">
                Zona giorno
              </span>
              <br />
              Soggiorno con zona pranzo e angolo cottura.
            </p>

            <p>
              <span className="font-semibold text-stone-800">
                Balcone
              </span>
              <br />
              Balcone con affaccio panoramico sul paese.
            </p>
          </div>
        </div>

        {/* CUCINA */}
        <div className="mt-5 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <div className="text-2xl">
            🍳
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            Cucina
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            La cucina è attrezzata per preparare i pasti durante il soggiorno
            e dispone di piano cottura a gas, forno elettrico, forno a
            microonde e frigorifero con celletta freezer.
          </p>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Sono inoltre disponibili macchina da caffè, set per tè e caffè,
            stoviglie, pentole, posate e i principali utensili da cucina.
          </p>
        </div>

        {/* COMFORT */}
        <div className="mt-5 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <div className="text-2xl">
            ✨
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            Comfort e servizi
          </h2>

          <div className="mt-4 space-y-2 text-sm leading-6 text-stone-600">
            <p>• Aria condizionata</p>
            <p>• Riscaldamento</p>
            <p>• TV</p>
            <p>• Lavatrice</p>
            <p>• Stendibiancheria</p>
            <p>• Armadi con grucce</p>
            <p>• Shampoo e bagnoschiuma</p>
          </div>
        </div>

        {/* ESTERNO */}
        <div className="mt-5 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
          <div className="text-2xl">
            🌅
          </div>

          <h2 className="mt-3 text-xl font-semibold">
            Vista panoramica
          </h2>

          <p className="mt-3 text-sm leading-6 text-stone-600">
            Dal balcone è possibile osservare il paese di Santa Teresa
            Gallura dall&apos;alto. È uno degli aspetti che distingue
            La Bandera Panorama dall&apos;altro appartamento.
          </p>
        </div>

        {/* NOTA */}
        <div className="mt-5 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            💡 Da ricordare
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Per informazioni specifiche su biancheria, consumi elettrici,
            aria condizionata e regole della casa, consulta le rispettive
            sezioni dell&apos;App.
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