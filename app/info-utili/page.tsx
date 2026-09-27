import Link from "next/link";

export default function InfoUtiliPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white px-6 py-8 shadow-sm">

        {/* TORNA ALLA HOME */}
        <Link
          href="/"
          className="text-sm font-medium text-sky-700"
        >
          ← Torna alla Home
        </Link>

        {/* TITOLO */}
        <div className="mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            CASE VACANZA LA BANDERA
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Info utili
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Informazioni pratiche e servizi utili durante il vostro
            soggiorno a Santa Teresa Gallura.
          </p>
        </div>

        {/* SEZIONI IN ORDINE ALFABETICO */}
        <div className="mt-8 grid gap-4">

          {/* BANCHE ATM POSTE */}
          <Link
            href="/info-utili/banche-atm-poste"
            className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl">🏦</span>

              <div>
                <h2 className="font-semibold">
                  Banche, ATM e Poste
                </h2>

                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Sportelli bancari, prelievi e servizi postali.
                </p>

                <p className="mt-2 text-sm font-medium text-sky-700">
                  Apri →
                </p>
              </div>
            </div>
          </Link>

          {/* DISTRIBUTORI */}
          <Link
            href="/info-utili/distributori-e-ricariche-elettriche"
            className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl">⛽</span>

              <div>
                <h2 className="font-semibold">
                  Distributori e ricariche elettriche
                </h2>

                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Carburante e punti di ricarica per auto elettriche.
                </p>

                <p className="mt-2 text-sm font-medium text-sky-700">
                  Apri →
                </p>
              </div>
            </div>
          </Link>

          {/* FARMACIA E ASSISTENZA */}
          <Link
            href="/info-utili/farmacia-assistenza"
            className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl">💊</span>

              <div>
                <h2 className="font-semibold">
                  Farmacia e assistenza
                </h2>

                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Farmacie, assistenza sanitaria e numeri utili.
                </p>

                <p className="mt-2 text-sm font-medium text-sky-700">
                  Apri →
                </p>
              </div>
            </div>
          </Link>

          {/* MERCATO */}
          <Link
            href="/info-utili/mercato"
            className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl">🛍️</span>

              <div>
                <h2 className="font-semibold">
                  Mercato
                </h2>

                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Informazioni sul mercato di Santa Teresa Gallura.
                </p>

                <p className="mt-2 text-sm font-medium text-sky-700">
                  Apri →
                </p>
              </div>
            </div>
          </Link>

          {/* PARCHEGGI E ZTL */}
          <Link
            href="/info-utili/parcheggi-ztl"
            className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl">🅿️</span>

              <div>
                <h2 className="font-semibold">
                  Parcheggi e ZTL
                </h2>

                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Informazioni per muoversi e parcheggiare in paese.
                </p>

                <p className="mt-2 text-sm font-medium text-sky-700">
                  Apri →
                </p>
              </div>
            </div>
          </Link>

          {/* PORTO E TRAGHETTI */}
          <Link
            href="/info-utili/porto-traghetti"
            className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl">⛴️</span>

              <div>
                <h2 className="font-semibold">
                  Porto e traghetti
                </h2>

                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Informazioni sui collegamenti marittimi da Santa Teresa.
                </p>

                <p className="mt-2 text-sm font-medium text-sky-700">
                  Apri →
                </p>
              </div>
            </div>
          </Link>

          {/* RACCOLTA DIFFERENZIATA IN EVIDENZA */}
          <div className="rounded-2xl bg-sky-50 p-5 ring-2 ring-sky-300">
            <div className="flex items-start gap-4">
              <span className="text-2xl">♻️</span>

              <div className="min-w-0">
                <h2 className="font-semibold text-stone-900">
                  Raccolta differenziata
                </h2>

                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Indicazioni valide per La Bandera Terrace e
                  La Bandera Panorama.
                </p>

                <div className="mt-4 space-y-2 text-sm leading-6 text-stone-600">
                  <p>
                    Separate correttamente organico, plastica e metalli,
                    carta e cartone, vetro e rifiuto secco residuo.
                  </p>

                  <p>
                    Prima di conferire i rifiuti, controllate sempre il
                    calendario previsto per il giorno di raccolta.
                  </p>

                  <p>
                    Se il giorno del check-out non coincide con il giorno
                    previsto per il ritiro di una determinata tipologia di
                    rifiuto, non lasciate sacchi all&apos;esterno
                    dell&apos;appartamento.
                  </p>

                  <p>
                    In caso di necessità potete utilizzare l&apos;Ecoisola
                    comunale, seguendo le modalità di accesso e conferimento
                    previste dal Comune.
                  </p>
                </div>

                <a
                  href="https://www.comune.santateresagallura.ss.it/it/page/raccolta-differenziata"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block rounded-xl bg-sky-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-sky-700"
                >
                  📅 Consulta le informazioni ufficiali
                </a>
              </div>
            </div>
          </div>

          {/* SUPERMERCATI */}
          <Link
            href="/info-utili/supermercati"
            className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl">🛒</span>

              <div>
                <h2 className="font-semibold">
                  Supermercati
                </h2>

                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Dove fare la spesa durante il soggiorno.
                </p>

                <p className="mt-2 text-sm font-medium text-sky-700">
                  Apri →
                </p>
              </div>
            </div>
          </Link>

          {/* TRASPORTI */}
          <Link
            href="/info-utili/trasporti"
            className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl">🚌</span>

              <div>
                <h2 className="font-semibold">
                  Trasporti
                </h2>

                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Autobus e collegamenti per spostarsi sul territorio.
                </p>

                <p className="mt-2 text-sm font-medium text-sky-700">
                  Apri →
                </p>
              </div>
            </div>
          </Link>

        </div>

        {/* NOTA */}
        <div className="mt-8 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
          <h2 className="font-semibold">
            ℹ️ Durante il soggiorno
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Per molte località potete aprire direttamente le indicazioni
            dalla posizione in cui vi trovate, utilizzando la geolocalizzazione
            del vostro dispositivo.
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