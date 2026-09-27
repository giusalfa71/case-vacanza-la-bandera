import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto min-h-screen max-w-md bg-white shadow-sm">

        {/* FOTO PRINCIPALE */}
        <div className="relative h-72 w-full">
          <Image
            src="/renabiancagrandangolo.jpg"
            alt="Rena Bianca - Santa Teresa Gallura"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 text-white">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em]">
              Santa Teresa Gallura
            </p>

            <h1 className="text-3xl font-semibold leading-tight">
              Case Vacanza
              <br />
              La Bandera
            </h1>
          </div>
        </div>

        {/* BENVENUTO */}
        <div className="px-6 pb-10 pt-7">
          <p className="text-sm font-medium text-sky-700">
            GALLURA BOOKING
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Benvenuti a casa
          </h2>

          <p className="mt-2 leading-6 text-stone-600">
            Tutto quello che vi serve per vivere al meglio il vostro soggiorno
            a Santa Teresa Gallura.
          </p>

          {/* MENU */}
          <div className="mt-7 grid grid-cols-2 gap-3">

            {/* CASE VACANZA */}
            <Link
              href="/appartamenti"
              className="col-span-2 rounded-2xl bg-stone-50 p-4 text-left ring-1 ring-stone-200 transition hover:bg-stone-100"
            >
              <span className="text-2xl">🏠</span>

              <h3 className="mt-3 font-semibold tracking-wide">
                Case vacanze LA BANDERA
              </h3>

              <p className="mt-1 text-sm italic leading-5 text-stone-600">
                Due appartamenti a Santa Teresa Gallura per vivere il mare,
                il paese e la libertà di sentirsi a casa, anche in vacanza.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-4">

                {/* TERRACE */}
                <div className="flex items-start gap-2">
                  <Image
                    src="/icon-terrace-green-transparent.png"
                    alt=""
                    width={42}
                    height={42}
                    className="shrink-0 object-contain"
                  />

                  <div>
                    <p className="text-base font-semibold text-stone-900">
                      La Bandera Terrace
                    </p>

                    <p className="mt-1 text-xs italic leading-5 text-stone-500">
                      Per una vacanza da vivere all&apos;aperto.
                    </p>
                  </div>
                </div>

                {/* PANORAMA */}
                <div className="flex items-start gap-2">
                  <Image
                    src="/icon-panorama-green-transparent.png"
                    alt=""
                    width={42}
                    height={42}
                    className="shrink-0 object-contain"
                  />

                  <div>
                    <p className="text-base font-semibold text-stone-900">
                      La Bandera Panorama
                    </p>

                    <p className="mt-1 text-xs italic leading-5 text-stone-500">
                      Santa Teresa davanti{" "}
                      <span className="whitespace-nowrap">a voi!</span>
                    </p>
                  </div>
                </div>

              </div>
            </Link>

            {/* CHECK-IN */}
            <Link
              href="/check-in"
              className="rounded-2xl bg-stone-50 p-4 text-left ring-1 ring-stone-200 transition hover:bg-stone-100"
            >
              <span className="text-2xl">🔑</span>

              <h3 className="mt-3 font-semibold">
                Check-in
                <br />
                &amp; Check-out
              </h3>

              <p className="mt-1 text-xs leading-5 text-stone-500">
                Arrivo e partenza
              </p>
            </Link>

            {/* SPIAGGE */}
            <Link
              href="/spiagge"
              className="rounded-2xl bg-stone-50 p-4 text-left ring-1 ring-stone-200 transition hover:bg-stone-100"
            >
              <span className="text-2xl">🏖️</span>

              <h3 className="mt-3 font-semibold">
                Spiagge
              </h3>

              <p className="mt-1 text-xs leading-5 text-stone-500">
                I nostri luoghi preferiti
              </p>
            </Link>

            {/* RISTORANTI */}
            <Link
              href="/ristoranti-e-locali"
              className="rounded-2xl bg-stone-50 p-4 text-left ring-1 ring-stone-200 transition hover:bg-stone-100"
            >
              <span className="text-2xl">🍽️</span>

              <h3 className="mt-3 font-semibold">
                Ristoranti e locali
              </h3>

              <p className="mt-1 text-xs leading-5 text-stone-500">
                Mangiare, bere e
                <br />
                vivere Santa Teresa
              </p>
            </Link>

            {/* DA VEDERE */}
            <Link
              href="/da-vedere"
              className="rounded-2xl bg-stone-50 p-4 text-left ring-1 ring-stone-200 transition hover:bg-stone-100"
            >
              <span className="text-2xl">📍</span>

              <h3 className="mt-3 font-semibold">
                Da vedere
              </h3>

              <p className="mt-1 text-xs leading-5 text-stone-500">
                Scoprite la Gallura
              </p>
            </Link>

            {/* INFO UTILI */}
            <Link
              href="/info-utili"
              className="rounded-2xl bg-sky-50 p-4 text-left ring-1 ring-sky-100 transition hover:bg-sky-100"
            >
              <span className="text-2xl">ℹ️</span>

              <h3 className="mt-3 font-semibold">
                Info utili
              </h3>

              <p className="mt-1 text-xs leading-5 text-stone-500">
                Servizi e informazioni pratiche
              </p>
            </Link>

            {/* CONTATTI */}
            <Link
              href="/contatti"
              className="rounded-2xl bg-stone-50 p-4 text-left ring-1 ring-stone-200 transition hover:bg-stone-100"
            >
              <span className="text-2xl">📞</span>

              <h3 className="mt-3 font-semibold">
                Contatti
              </h3>

              <p className="mt-1 text-xs leading-5 text-stone-500">
                Per qualsiasi necessità durante il soggiorno
              </p>
            </Link>

          </div>

          {/* FOOTER */}
          <p className="mt-9 text-center text-xs text-stone-400">
            Case Vacanza La Bandera · Gallura Booking
          </p>
        </div>

      </section>
    </main>
  );
}