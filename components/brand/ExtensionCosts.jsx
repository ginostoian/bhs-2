export default function ExtensionCosts() {
  return (
    <section id="costs" className="bh-wrap bh-section">
      <p className="bh-eyebrow">2026 London prices</p>
      <h2 className="bh-heading">How much does a house extension cost in London?</h2>
      <div style={{ overflowX: "auto" }}>
        <table className="bh-table">
          <thead>
            <tr>
              <th>Extension type</th>
              <th>Construction cost (our 2026 London prices)</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Side return", "£35,000 to £60,000"],
              ["Single-storey rear extension", "£50,000 to £95,000"],
              ["Wraparound extension", "£75,000 to £140,000"],
              ["Kitchen extension with fit-out", "£80,000 to £160,000"],
              ["Double-storey extension", "£100,000 to £200,000+"],
            ].map(([name, range]) => (
              <tr key={name}>
                <th>{name}</th>
                <td>{range}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="bh-small" style={{ marginTop: 24 }}>
        These are build costs before VAT, design fees and your kitchen. For
        example, our rear extension with a new WC and storage room in
        Walthamstow came to £88,900 + VAT, or £106,700 with VAT.
      </p>
      <p style={{ marginTop: 16 }}>
        Most take 12 to 24 weeks on site. Counting drawings, permissions and party wall notices, allow 6 to 10 months from first call to first dinner. For a full breakdown, see our{" "}<a className="bh-text-link" href="/blog/single-storey-extension-cost-london">extension cost guide</a> or{" "}<a className="bh-text-link" href="/blog/house-extension-types">compare every type of house extension</a>.
      </p>
    </section>
  );
}
