"use client";

export default function CanneAlVentoPage() {
  const apriIndicazioni = () => {
    const destinazione = encodeURIComponent(
      "Canne al Vento Cafè, Via Nazionale 23, Santa Teresa Gallura"
    );

    if (!navigator.geolocation) {
      window.open(
        `https://www.google.com/maps/dir/?api=1&destination=${destinazione}&travelmode=driving`,
        "_blank"
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        window.open(
          `https://www.google.com/maps/dir/?api=1&origin=${lat},${lon}&destination=${destinazione}&travelmode=driving`,
          "_blank"
        );
      },
      () => {
        window.open(
          `https://www.google.com/maps/dir/?api=1&destination=${destinazione}&travelmode=driving`,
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
      {/* TORNA INDIETRO */}
      <a
        href="/ristoranti-e-locali"
        style={{
          display: "inline-block",
          marginBottom: "32px",
          color: "#087dbd",
          textDecoration: "none",
          fontSize: "15px",
          fontWeight: 500,
        }}
      >
        ← Torna a Ristoranti e locali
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
        Canne al Vento Cafè
      </h1>

      {/* TIPOLOGIA */}
      <p
        style={{
          fontSize: "17px",
          lineHeight: 1.5,
          fontWeight: 600,
          margin: "0 0 28px",
        }}
      >
        Cafè · Colazione · Pranzo · Aperitivo · Cocktail
      </p>

      {/* PREZZO */}
      <div
        style={{
          border: "1px solid #e1e1e1",
          borderRadius: "16px",
          padding: "20px",
          marginBottom: "18px",
          background: "#fafafa",
        }}
      >
        <div
          style={{
            fontSize: "16px",
            fontWeight: 700,
            marginBottom: "7px",
          }}
        >
          💶 Prezzo a persona: 1–10 €
        </div>

        <div
          style={{
            fontSize: "14px",
            color: "#666",
          }}
        >
          Prezzo indicativo rilevato online
        </div>
      </div>

      {/* DESCRIZIONE */}
      <div
        style={{
          border: "1px solid #e1e1e1",
          borderRadius: "16px",
          padding: "20px",
          marginBottom: "18px",
          background: "#fafafa",
        }}
      >
        <div
          style={{
            fontSize: "24px",
            marginBottom: "12px",
          }}
        >
          ☕
        </div>

        <h2
          style={{
            fontSize: "19px",
            margin: "0 0 12px",
          }}
        >
          Il locale
        </h2>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            margin: 0,
            color: "#555",
          }}
        >
          Un locale storico e molto frequentato lungo la via principale di
          Santa Teresa Gallura, adatto a diversi momenti della giornata:
          dalla colazione al pranzo, fino all&apos;aperitivo e al dopocena.
        </p>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            margin: "14px 0 0",
            color: "#555",
          }}
        >
          La proposta comprende caffetteria, cornetti, panini, primi piatti,
          stuzzichini, vini e cocktail. È una scelta pratica per una pausa
          veloce, un aperitivo con salumi e formaggi o semplicemente per
          fermarsi a bere qualcosa prima di raggiungere il centro storico.
        </p>
      </div>

      {/* CONTATTI */}
      <div
        style={{
          border: "1px solid #e1e1e1",
          borderRadius: "16px",
          padding: "20px",
          marginBottom: "18px",
          background: "#fafafa",
        }}
      >
        <div
          style={{
            fontSize: "24px",
            marginBottom: "12px",
          }}
        >
          📍
        </div>

        <h2
          style={{
            fontSize: "19px",
            margin: "0 0 10px",
          }}
        >
          Dove si trova
        </h2>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.6,
            margin: "0 0 18px",
            color: "#555",
          }}
        >
          Via Nazionale 23
          <br />
          Santa Teresa Gallura
        </p>

        <div
          style={{
            borderTop: "1px solid #e2e2e2",
            paddingTop: "16px",
          }}
        >
          <strong style={{ fontSize: "16px" }}>
            📞 Telefono
          </strong>

          <p
            style={{
              fontSize: "16px",
              margin: "7px 0 0",
              color: "#555",
            }}
          >
            +39 366 285 9443
          </p>
        </div>
      </div>

      {/* PULSANTE CHIAMA */}
      <a
        href="tel:+393662859443"
        style={{
          display: "block",
          width: "100%",
          boxSizing: "border-box",
          textAlign: "center",
          padding: "15px 14px",
          marginBottom: "12px",
          borderRadius: "12px",
          background: "#168dcc",
          color: "#ffffff",
          textDecoration: "none",
          fontSize: "16px",
          fontWeight: 700,
        }}
      >
        📞 Chiama
      </a>

      {/* PULSANTE INDICAZIONI */}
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
        🚗 Indicazioni dalla tua posizione
      </button>
    </main>
  );
}