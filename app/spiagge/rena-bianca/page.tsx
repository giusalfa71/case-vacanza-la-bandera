"use client";

export default function RenaBiancaPage() {
  const apriIndicazioni = () => {
    const destinazione = encodeURIComponent(
      "Spiaggia Rena Bianca, Santa Teresa Gallura"
    );

    if (!navigator.geolocation) {
      window.open(
        `https://www.google.com/maps/dir/?api=1&destination=${destinazione}&travelmode=walking`,
        "_blank"
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        window.open(
          `https://www.google.com/maps/dir/?api=1&origin=${lat},${lon}&destination=${destinazione}&travelmode=walking`,
          "_blank"
        );
      },
      () => {
        window.open(
          `https://www.google.com/maps/dir/?api=1&destination=${destinazione}&travelmode=walking`,
          "_blank"
        );
      }
    );
  };

  return (
    <main
      style={{
        maxWidth: "445px",
        margin: "0 auto",
        minHeight: "100vh",
        padding: "38px 24px 50px",
        background: "#ffffff",
        fontFamily: "Arial, sans-serif",
        color: "#252525",
        boxSizing: "border-box",
      }}
    >
      {/* TORNA ALLE SPIAGGE */}
      <a
        href="/spiagge"
        style={{
          display: "inline-block",
          marginBottom: "32px",
          color: "#087dbd",
          textDecoration: "none",
          fontSize: "15px",
          fontWeight: 500,
        }}
      >
        ← Torna alle spiagge
      </a>

      {/* BRAND */}
      <div
        style={{
          color: "#087dbd",
          fontSize: "14px",
          letterSpacing: "4px",
          marginBottom: "14px",
        }}
      >
        CASE VACANZA LA BANDERA
      </div>

      {/* TITOLO */}
      <h1
        style={{
          fontSize: "30px",
          lineHeight: 1.15,
          margin: "0 0 12px",
          fontWeight: 700,
        }}
      >
        Rena Bianca
      </h1>

      {/* SOTTOTITOLO */}
      <p
        style={{
          fontSize: "17px",
          lineHeight: 1.5,
          fontWeight: 600,
          margin: "0 0 28px",
        }}
      >
        Il mare di Santa Teresa, a due passi dal centro.
      </p>

      {/* LA SPIAGGIA */}
      <div
        style={{
          border: "1px solid #e1e1e1",
          borderRadius: "16px",
          padding: "20px",
          marginBottom: "18px",
          background: "#fafafa",
        }}
      >
        <div style={{ fontSize: "24px", marginBottom: "12px" }}>
          🏖️
        </div>

        <h2
          style={{
            fontSize: "19px",
            margin: "0 0 12px",
          }}
        >
          La spiaggia
        </h2>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            margin: 0,
            color: "#555",
          }}
        >
          Sabbia finissima, acqua cristallina e la comodità di poter
          raggiungere la spiaggia direttamente a piedi dal centro di
          Santa Teresa Gallura.
        </p>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            margin: "14px 0 0",
            color: "#555",
          }}
        >
          Il fondale digrada gradualmente ed è particolarmente piacevole
          anche per le famiglie con bambini.
        </p>
      </div>

      {/* DA SAPERE */}
      <div
        style={{
          border: "1px solid #e1e1e1",
          borderRadius: "16px",
          padding: "20px",
          marginBottom: "18px",
          background: "#fafafa",
        }}
      >
        <div style={{ fontSize: "24px", marginBottom: "12px" }}>
          💡
        </div>

        <h2
          style={{
            fontSize: "19px",
            margin: "0 0 12px",
          }}
        >
          Da sapere
        </h2>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            margin: 0,
            color: "#555",
          }}
        >
          È la spiaggia più comoda se non volete usare l&apos;auto.
          Nei mesi di maggiore affluenza conviene arrivare presto.
        </p>
      </div>

      {/* PRENOTAZIONE SPIAGGIA */}
      <div
        style={{
          border: "1px solid #e7c96f",
          borderRadius: "16px",
          padding: "20px",
          marginBottom: "18px",
          background: "#fffaf0",
        }}
      >
        <div
          style={{
            fontSize: "26px",
            marginBottom: "12px",
          }}
        >
          🎟️
        </div>

        <h2
          style={{
            fontSize: "19px",
            margin: "0 0 12px",
            color: "#252525",
            fontWeight: 600,
          }}
        >
          Prenotazione della spiaggia
        </h2>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            margin: "0 0 16px",
            color: "#555",
          }}
        >
          Durante la stagione estiva l&apos;accesso alla Rena Bianca è
          contingentato. Prima di andare in spiaggia verifica la disponibilità
          e prenota il tuo ingresso sul portale ufficiale.
        </p>

        <a
          href="https://www.lovesantateresa.it/booking/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "block",
            width: "100%",
            boxSizing: "border-box",
            textAlign: "center",
            padding: "14px",
            borderRadius: "12px",
            background: "#168dcc",
            color: "#ffffff",
            textDecoration: "none",
            fontSize: "16px",
            fontWeight: 700,
          }}
        >
          🎟️ Prenota Rena Bianca
        </a>

        <p
          style={{
            margin: "12px 0 0",
            fontSize: "13px",
            lineHeight: 1.5,
            color: "#777",
          }}
        >
          Verifica sempre sul portale ufficiale modalità, disponibilità
          e condizioni di accesso aggiornate.
        </p>
      </div>

      {/* PARCHEGGIO */}
      <div
        style={{
          border: "14px solid #168dcc",
          borderRadius: "16px",
          marginBottom: "18px",
          background: "#ffffff",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "22px 20px",
            textAlign: "center",
            background: "#ffffff",
          }}
        >
          <div
            style={{
              fontSize: "26px",
              marginBottom: "12px",
            }}
          >
            🅿️
          </div>

          <h2
            style={{
              fontSize: "19px",
              margin: "0 0 14px",
              fontWeight: 600,
              color: "#252525",
            }}
          >
            Parcheggio
          </h2>

          <p
            style={{
              fontSize: "16px",
              lineHeight: 1.7,
              margin: 0,
              color: "#555",
            }}
          >
            La spiaggia si trova nel centro di Santa Teresa Gallura e non è
            necessario raggiungerla in auto. Se arrivi in macchina, cerca
            parcheggio nelle vie circostanti e prosegui a piedi verso
            l&apos;accesso alla spiaggia.
          </p>
        </div>
      </div>

      {/* INDICAZIONI */}
      <button
        onClick={apriIndicazioni}
        style={{
          display: "block",
          width: "100%",
          boxSizing: "border-box",
          padding: "15px 14px",
          border: "none",
          borderRadius: "12px",
          background: "#168dcc",
          color: "#ffffff",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: 700,
        }}
      >
        🚶 Indicazioni dalla tua posizione
      </button>
    </main>
  );
}