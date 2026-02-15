export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        marginTop: 40,
        borderTop: "1px solid #e5e7eb",
        padding: "18px 16px",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <strong>Elevate Digital</strong>
        <span style={{ color: "#374151" }}>© {year} Elevate Digital. All rights reserved.</span>
      </div>
    </footer>
  );
}
