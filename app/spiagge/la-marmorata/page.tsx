"use client";

export default function LaMarmorataPage() {
  const apriIndicazioni = () => {
    const destinazione = encodeURIComponent(
      "Spiaggia La Marmorata, Santa Teresa Gallura"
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
        La Marmorata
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
        Una grande baia per una giornata di mare.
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
          🌊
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
          Ampia, comoda e scenografica, con sabbia chiara, acqua trasparente
          e un fondale che digrada gradualmente. Davanti alla costa si trovano
          gli isolotti della Marmorata, che rendono il paesaggio
          particolarmente suggestivo.
        </p>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            margin: "14px 0 0",
            color: "#555",
          }}
        >
          È una spiaggia adatta anche alle famiglie e una buona scelta per
          trascorrere diverse ore al mare senza dover cambiare zona durante
          la giornata.
        </p>
      </div>

      {/* IDEALE PER */}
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
          ☀️
        </div>

        <h2
          style={{
            fontSize: "19px",
            margin: "0 0 12px",
          }}
        >
          Ideale per
        </h2>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            margin: 0,
            color: "#555",
          }}
        >
          Una giornata intera di mare, soprattutto se cercate una spiaggia
          ampia, un fondale graduale e una sistemazione comoda anche per
          famiglie con bambini.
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
            Nei pressi della spiaggia sono presenti aree dove lasciare
            l&apos;auto. Durante i mesi di luglio e agosto La Marmorata è
            molto frequentata, quindi è consigliabile arrivare nelle prime
            ore della mattina per trovare più facilmente posto.
          </p>
        </div>
      </div>

      {/* CONSIGLIO */}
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
          Un consiglio
        </h2>

        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            margin: 0,
            color: "#555",
          }}
        >
          Se volete trascorrere tutta la giornata in spiaggia, portate con voi
          acqua e tutto ciò che può servirvi. In alta stagione è sempre meglio
          partire presto, sia per il parcheggio sia per scegliere con calma il
          punto della spiaggia che preferite.
        </p>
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
        🚗 Indicazioni dalla tua posizione
      </button>
    </main>
  );
}