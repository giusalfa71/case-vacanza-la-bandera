import Link from "next/link";

export default function AriaCondizionatabandera2Page() {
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
            Aria condizionata
          </h1>

          <p className="mt-3 leading-6 text-stone-600">
            Istruzioni e consigli per utilizzare correttamente l&apos;impianto
            durante il soggiorno.
          </p>
        </div>

        <div className="mt-8 grid gap-4">

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🎛️</span>
            <h2 className="mt-3 text-lg font-semibold">
              Telecomando
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Il telecomando si trova all&apos;interno dell&apos;appartamento.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">⏻</span>
            <h2 className="mt-3 text-lg font-semibold">
              Accensione e spegnimento
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Utilizzate il pulsante ON/OFF del telecomando. L&apos;interruttore
              dedicato nel quadro elettrico è normalmente già attivo; se il
              condizionatore non dovesse accendersi, verificate che
              l&apos;interruttore sia posizionato verso l&apos;alto.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🌡️</span>
            <h2 className="mt-3 text-lg font-semibold">
              Temperatura consigliata e modalità
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Vi consigliamo di non impostare una temperatura eccessivamente
              bassa, sia per evitare di sovraccaricare l&apos;impianto sia per
              contenere i consumi energetici.
            </p>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              In molti casi la modalità <strong>Deumidificatore</strong> può
              risultare più piacevole e confortevole rispetto al raffreddamento
              tradizionale.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🚪</span>
            <h2 className="mt-3 text-lg font-semibold">
              Quando uscite dall&apos;appartamento
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Se vi assentate per qualche ora, vi consigliamo di non spegnere
              completamente l&apos;impianto, ma di lasciarlo attivo a una
              temperatura leggermente più alta.
            </p>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              In questo modo, al vostro rientro, l&apos;ambiente non sarà
              surriscaldato e raggiungerà più rapidamente la temperatura
              desiderata.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
            <span className="text-2xl">🪟</span>
            <h2 className="mt-3 text-lg font-semibold">
              Porte e finestre
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              L&apos;impianto non è dotato di sensori automatici sugli
              infissi. Per evitare sprechi energetici, vi chiediamo quindi di
              tenere porte e finestre ben chiuse durante il funzionamento
              dell&apos;aria condizionata.
            </p>
          </div>

        </div>

        <p className="mt-10 text-center text-xs text-stone-400">
          La Bandera Panorama · Gallura Booking
        </p>

      </section>
    </main>
  );
}