import Link from "next/link";
import { cookies } from "next/headers";

export default async function AssistenzaBandera1Page() {
  const cookieStore = await cookies();
  const vistaSito = cookieStore.get("vista_accesso")?.value === "sito";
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
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-700">
            La Bandera View
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Assistenza
          </h1>

          <p className="mt-4 leading-7 text-stone-600">
            Per qualsiasi necessità relativa all&apos;appartamento o al vostro
            soggiorno, non esitate a contattarci. Faremo il possibile per
            aiutarvi e trovare rapidamente una soluzione.
          </p>
        </div>

        <div className="mt-8 grid gap-4">
{!vistaSito && (
          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">📞</span>

            <h2 className="mt-3 text-lg font-semibold">
              Contatti della struttura
            </h2>

            <div className="mt-4 grid gap-3">

              <a
                href="tel:+393497564851"
                className="rounded-xl bg-sky-700 px-4 py-3 text-center text-sm font-medium text-white"
              >
                📞 Chiama Giuseppe
              </a>

              <a
                href="tel:+398617970"
                className="rounded-xl bg-sky-700 px-4 py-3 text-center text-sm font-medium text-white"
              >
                📞 Chiama Davide
              </a>

            </div>
          </div>
                    )}

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🆘</span>

            <h2 className="mt-3 text-lg font-semibold">
              Numeri di emergenza
            </h2>

            <div className="mt-4 grid gap-3">

              <a
                href="tel:112"
                className="rounded-xl bg-white p-4 ring-1 ring-stone-200"
              >
                <p className="font-semibold">
                  🚨 112 – Numero Unico di Emergenza
                </p>
                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Per situazioni di emergenza che richiedono l&apos;intervento
                  delle Forze dell&apos;Ordine, dei Vigili del Fuoco o del
                  Soccorso Sanitario.
                </p>
              </a>

              <a
                href="tel:118"
                className="rounded-xl bg-white p-4 ring-1 ring-stone-200"
              >
                <p className="font-semibold">
                  🚑 118 – Soccorso Sanitario
                </p>
                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Per emergenze sanitarie.
                </p>
              </a>

              <a
                href="tel:115"
                className="rounded-xl bg-white p-4 ring-1 ring-stone-200"
              >
                <p className="font-semibold">
                  🔥 115 – Vigili del Fuoco
                </p>
                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Per incendi, fughe di gas e altre situazioni di pericolo.
                </p>
              </a>

              <a
                href="tel:113"
                className="rounded-xl bg-white p-4 ring-1 ring-stone-200"
              >
                <p className="font-semibold">
                  👮 113 – Polizia di Stato
                </p>
                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Per emergenze di pubblica sicurezza.
                </p>
              </a>

            </div>
          </div>

        </div>

        <p className="mt-10 text-center text-xs text-stone-400">
          La Bandera Terrace · Gallura Booking
        </p>

      </section>
    </main>
  );
}