import Link from "next/link";
import { cookies } from "next/headers";

export default async function ContattiPage() {
    const cookieStore = await cookies();
  const vistaSito = cookieStore.get("vista_accesso")?.value === "sito";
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
            Contatti
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Per qualsiasi necessità durante il soggiorno potete
            contattarci direttamente.
          </p>
        </div>

{!vistaSito && (
          <>
            {/* GIUSEPPE */}
        <div className="mt-8 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <div className="flex items-center gap-3">
            <span className="text-2xl">👤</span>

            <div>
              <h2 className="text-lg font-semibold">
                Giuseppe
              </h2>

              <p className="mt-1 text-sm text-stone-600">
                +39 349 756 4851
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <a
              href="tel:+393497564851"
              className="rounded-xl bg-white px-3 py-3 text-center text-sm font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
            >
              📞 Chiama
            </a>

            <a
              href="https://wa.me/393497564851"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white px-3 py-3 text-center text-sm font-medium text-green-700 ring-1 ring-stone-200 transition hover:bg-green-50"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>

        {/* DAVIDE */}
        <div className="mt-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
          <div className="flex items-center gap-3">
            <span className="text-2xl">👤</span>

            <div>
              <h2 className="text-lg font-semibold">
                Davide
              </h2>

              <p className="mt-1 text-sm text-stone-600">
                +39 349 861 7970
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <a
              href="tel:+393498617970"
              className="rounded-xl bg-white px-3 py-3 text-center text-sm font-medium text-sky-700 ring-1 ring-stone-200 transition hover:bg-sky-50"
            >
              📞 Chiama
            </a>

            <a
              href="https://wa.me/393498617970"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white px-3 py-3 text-center text-sm font-medium text-green-700 ring-1 ring-stone-200 transition hover:bg-green-50"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>

        {/* MESSAGGIO */}
        <div className="mt-6 rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
          <h2 className="font-semibold">
            💬 Durante il soggiorno
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Per richieste o necessità potete scriverci anche tramite
            WhatsApp. Cercheremo di aiutarvi nel più breve tempo possibile.
          </p>
        </div>
 </>
        )}
        {/* EMERGENZE */}
        <div className="mt-6 rounded-2xl bg-red-50 p-5 ring-1 ring-red-100">
          <h2 className="text-lg font-semibold">
            🆘 Numeri di emergenza
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            In caso di emergenza utilizzate i numeri dei servizi
            pubblici competenti.
          </p>

          <div className="mt-4 space-y-3">

            <a
              href="tel:112"
              className="flex items-center justify-between rounded-xl bg-white px-4 py-3 ring-1 ring-red-100"
            >
              <div>
                <p className="font-semibold">
                  Numero Unico di Emergenza
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  NUE
                </p>
              </div>

              <span className="text-lg font-semibold text-red-700">
                112
              </span>
            </a>

            <a
              href="tel:118"
              className="flex items-center justify-between rounded-xl bg-white px-4 py-3 ring-1 ring-red-100"
            >
              <span className="font-medium">
                Emergenza sanitaria
              </span>

              <span className="font-semibold text-red-700">
                118
              </span>
            </a>

            <a
              href="tel:115"
              className="flex items-center justify-between rounded-xl bg-white px-4 py-3 ring-1 ring-red-100"
            >
              <span className="font-medium">
                Vigili del Fuoco
              </span>

              <span className="font-semibold text-red-700">
                115
              </span>
            </a>

          </div>
        </div>

                {!vistaSito && (
          <div className="mt-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
          <h2 className="font-semibold">
            💡 Da sapere
          </h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Per situazioni di reale emergenza contattate direttamente
            il 112. Per necessità relative all&apos;appartamento o al
            soggiorno potete invece contattare Giuseppe o Davide.
          </p>
        </div>
        )}
        {/* FOOTER */}
        <p className="mt-9 text-center text-xs text-stone-400">
          Case Vacanza La Bandera · Gallura Booking
        </p>

      </section>
    </main>
  );
}