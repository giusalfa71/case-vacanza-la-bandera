"use client";

export default function RenaDiPonentePage() {
  const apriIndicazioni = () => {
    const destinazione = encodeURIComponent(
      "Rena di Ponente, Capo Testa, Santa Teresa Gallura"
    );

    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${destinazione}&travelmode=driving`,
      "_blank"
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
      <a href="/spiagge" style={{ color: "#087dbd", textDecoration: "none" }}>
        ← Torna alle spiagge
      </a>

      <div style={{ marginTop: "32px", color: "#087dbd", letterSpacing: "4px", fontSize: "14px" }}>
        CASE VACANZA LA BANDERA
      </div>

      <h1 style={{ fontSize: "30px", marginBottom: "12px" }}>
        Rena di Ponente
      </h1>

      <p style={{ fontSize: "17px", fontWeight: 600, lineHeight: 1.5 }}>
        Sabbia chiara e mare turchese a Capo Testa.
      </p>

      <div
        style={{
          marginTop: "28px",
          border: "1px solid #e1e1e1",
          borderRadius: "16px",
          padding: "20px",
          background: "#fafafa",
        }}
      >
        <div style={{ fontSize: "24px", marginBottom: "12px" }}>🏖️</div>

        <h2 style={{ fontSize: "19px" }}>La spiaggia</h2>

        <p style={{ fontSize: "16px", lineHeight: 1.7, color: "#555" }}>
          Ampia, luminosa e con fondale graduale: una delle spiagge più
          piacevoli di Capo Testa, anche per le famiglie.
        </p>

        <p style={{ fontSize: "16px", lineHeight: 1.7, color: "#555" }}>
          È caratterizzata da sabbia chiara, acqua trasparente e dal paesaggio
          granitico tipico di Capo Testa.
        </p>
      </div>

      <div
        style={{
          marginTop: "18px",
          border: "1px solid #e1e1e1",
          borderRadius: "16px",
          padding: "20px",
          background: "#fafafa",
        }}
      >
        <div style={{ fontSize: "24px", marginBottom: "12px" }}>💨</div>

        <h2 style={{ fontSize: "19px" }}>Quando sceglierla</h2>

        <p style={{ fontSize: "16px", lineHeight: 1.7, color: "#555" }}>
          Può essere particolarmente piacevole quando il vento soffia dal lato
          opposto della penisola di Capo Testa.
        </p>
      </div>

      <button
        onClick={apriIndicazioni}
        style={{
          marginTop: "18px",
          width: "100%",
          padding: "15px 14px",
          border: "none",
          borderRadius: "12px",
          background: "#168dcc",
          color: "#fff",
          fontSize: "16px",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        {/* PARCHEGGIO */}
<div
  style={{
    marginTop: "18px",
    border: "1px solid #e1e1e1",
    borderRadius: "16px",
    padding: "20px",
    background: "#fafafa",
  }}
>
  <div style={{ fontSize: "24px", marginBottom: "12px" }}>🅿️</div>

  <h2 style={{ fontSize: "19px", margin: "0 0 12px" }}>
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
    Arrivando a Capo Testa sono disponibili aree di parcheggio lungo la zona
    di accesso alla spiaggia. Nei mesi di luglio e agosto i posti si riempiono
    rapidamente: è consigliabile arrivare al mattino.
  </p>
</div>

        🚗 Indicazioni dalla tua posizione
      </button>
    </main>
  );
}