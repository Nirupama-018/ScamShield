interface Props {
  captured: any;
  scenario: any;
  onReset: () => void;
}

export default function SimulationResult({
  captured,
  scenario,
  onReset
}: Props) {
  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ color: "#ef4444" }}>⚠ You Were Phished</h2>

      <p>The attacker captured:</p>
      <ul>
        <li><strong>Username:</strong> {captured.username}</li>
        <li><strong>Password:</strong> {captured.password}</li>
      </ul>

      <hr />

      <h3>Why this worked:</h3>
      <ul>
        {scenario.reason.map((r: string, i: number) => (
          <li key={i}>{r}</li>
        ))}
      </ul>

      <h3>What attackers can now do:</h3>
      <ul>
        {scenario.danger.map((d: string, i: number) => (
          <li key={i}>{d}</li>
        ))}
      </ul>

      <p style={{ marginTop: 12, color: "#16a34a" }}>
        🔐 Data is stored only in this session and will now be cleared.
      </p>

      <button
        onClick={onReset}
        style={{
          marginTop: 12,
          padding: 10,
          background: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: 6
        }}
      >
        Return to Awareness Lab
      </button>
    </div>
  );
}
