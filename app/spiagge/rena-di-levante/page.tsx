"use client";

export default function RenaDiLevantePage() {
  const apriIndicazioni = () => {
    const destinazione = encodeURIComponent(
      "Rena di Levante Zia Colomba, Capo Testa, Santa Teresa Gallura"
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
        Rena di Levante – Zia Colomba
      </h1>

      <p style={{ fontSize: "17px", fontWeight: 600, lineHeight: 1.5 }}>
        Mare, granito e fondali da esplorare.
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
        <div style={{ fontSize: "24px", marginBottom: "12px" }}>🤿</div>

        <h2 style={{ fontSize: "19px" }}>La spiaggia</h2>

        <p style={{ fontSize: "16px", lineHeight: 1.7, color: "#555" }}>
          Sabbia, granito e zone rocciose: il lato di Capo Testa ideale per chi
          ama nuotare e osservare il fondale.
        </p>

        <p style={{ fontSize: "16px", lineHeight: 1.7, color: "#555" }}>
          Le rocce e l&apos;acqua limpida rendono questa zona particolarmente
          interessante anche per lo snorkeling.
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
          Essendo sul lato opposto rispetto a Rena di Ponente, può essere una
          buona alternativa in funzione della direzione del vento.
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
    Per raggiungere Rena di Levante si utilizzano le aree di parcheggio della
    zona di Capo Testa. Da qui si prosegue a piedi verso il lato orientale
    della penisola. In alta stagione è preferibile arrivare presto.
  </p>
</div>

        🚗 Indicazioni dalla tua posizione
      </button>
    </main>
  );
}