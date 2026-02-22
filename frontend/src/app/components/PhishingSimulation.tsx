import { useState } from "react";

type Screen = "menu" | "email" | "form" | "instagram";

interface ScamScenario {
  id: number;
  name: string;
  preview: string;
  danger: string[];
  reason: string[];
  type: "form" | "instagram";
}

const SCAMS: ScamScenario[] = [
  {
    id: 1,
    name: "Instagram Session Expired",
    preview: "Suspicious login detected. Re-login immediately.",
    danger: ["Account hijack", "Password reuse breach", "Social identity theft"],
    reason: [
      "Impersonates a trusted platform",
      "Collects login credentials directly",
      "Uses security fear to manipulate the user"
    ],
    type: "instagram"
  }
];

interface Props {
  onPhished: (data: any, scenario: ScamScenario) => void;
}

export default function PhishingSimulation({ onPhished }: Props) {
  const [screen, setScreen] = useState<Screen>("menu");
  const [current, setCurrent] = useState<ScamScenario | null>(null);

  const [data, setData] = useState({
    username: "",
    password: ""
  });

  const update = (e: any) =>
    setData({ ...data, [e.target.name]: e.target.value });

  /* ---------- MENU ---------- */

  if (screen === "menu") {
    return (
      <div style={{ padding: 20 }}>
        <h2>🎓 Website Phishing Simulation</h2>
        <p style={{ color: "#f97316" }}>
          ⚠ Educational Simulation – This is NOT a real login page.
        </p>

        {SCAMS.map((s) => (
          <div
            key={s.id}
            style={{
              border: "1px solid #ef4444",
              padding: 16,
              borderRadius: 8,
              marginTop: 12,
              cursor: "pointer"
            }}
            onClick={() => {
              setCurrent(s);
              setScreen("email");
            }}
          >
            <strong>{s.name}</strong>
            <p style={{ color: "#ef4444" }}>{s.preview}</p>
          </div>
        ))}
      </div>
    );
  }

  /* ---------- EMAIL ---------- */

  if (screen === "email" && current) {
    return (
      <div style={{ padding: 20 }}>
        <h3>⚠ SECURITY ALERT</h3>
        <p style={{ color: "#ef4444" }}>{current.preview}</p>

        <button
          style={{
            marginTop: 12,
            padding: 10,
            background: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: 6
          }}
          onClick={() =>
            setScreen(current.type === "instagram" ? "instagram" : "form")
          }
        >
          VERIFY NOW
        </button>
      </div>
    );
  }

  /* ---------- FAKE INSTAGRAM ---------- */

  if (screen === "instagram" && current) {
    return (
      <div style={{ padding: 20 }}>
        <h2 style={{ marginBottom: 10 }}>InstaSecure</h2>
        <p style={{ fontSize: 12, color: "#f97316" }}>
          ⚠ Simulation – Not real Instagram
        </p>

        <input
          name="username"
          placeholder="Username or email"
          onChange={update}
          style={{ display: "block", marginTop: 10, padding: 8 }}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={update}
          style={{ display: "block", marginTop: 10, padding: 8 }}
        />

        <button
          style={{
            marginTop: 12,
            padding: 10,
            background: "#0095f6",
            color: "white",
            border: "none",
            borderRadius: 6
          }}
          onClick={() => onPhished(data, current)}
        >
          Log In
        </button>
      </div>
    );
  }

  return null;
}
