import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Lock, AlertTriangle } from "lucide-react";

import PhishingSimulation from "./PhishingSimulation";
import SimulationResult from "./SimulationResult";

interface AwarenessLabProps {
  seniorMode: boolean;
}

export default function AwarenessLab({ seniorMode }: AwarenessLabProps) {
  const [mode, setMode] = useState<"email" | "website" | null>(null);
  const [showEmailFeedback, setShowEmailFeedback] = useState(false);

  const [capturedData, setCapturedData] = useState<any>(null);
  const [capturedScenario, setCapturedScenario] = useState<any>(null);

  /* =============================
     WEBSITE RESULT
  ============================== */
  if (capturedData && capturedScenario) {
    return (
      <SimulationResult
        captured={capturedData}
        scenario={capturedScenario}
        onReset={() => {
          setCapturedData(null);
          setCapturedScenario(null);
          setMode(null);
        }}
      />
    );
  }

  /* =============================
     WEBSITE PHISHING
  ============================== */
  if (mode === "website") {
    return (
      <PhishingSimulation
        onPhished={(data, scenario) => {
          setCapturedData(data);
          setCapturedScenario(scenario);
        }}
      />
    );
  }

  /* =============================
     EMAIL PHISHING (REALISTIC VERSION)
  ============================== */
  if (mode === "email") {
    return (
      <div className="space-y-6">

        <Button variant="outline" onClick={() => setMode(null)}>
          ← Back to Awareness Lab
        </Button>

        <Card className="shadow-md border border-gray-200 bg-white max-w-3xl mx-auto">
          <CardContent className="p-8 space-y-6">

            {/* Header */}
            <div className="border-b pb-4">
              <h2 className="text-2xl font-semibold">
                URGENT: Account Security Alert
              </h2>

              <div className="mt-2 text-sm text-gray-600 space-y-1">
                <p>
                  <strong>From:</strong>{" "}
                  Bank Security &lt;security@bankk-alert.com&gt;
                </p>
                <p><strong>To:</strong> you@example.com</p>
                <p><strong>Date:</strong> Today • 10:42 AM</p>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-4 text-gray-800 leading-relaxed">

              <p>Dear Customer,</p>

              <p>
                We detected unusual login attempts on your account
                from an unknown device.
              </p>

              <p>
                For your protection, your account will be suspended unless
                verification is completed within{" "}
                <span className="text-red-600 font-semibold">
                  24 hours
                </span>.
              </p>

              <p>
                Please verify your account immediately using the link below:
              </p>

              {/* Fake Link */}
              <p
                onClick={() => setShowEmailFeedback(true)}
                className="text-blue-600 underline cursor-pointer break-all"
              >
                https://secure-bank-verification.com/login
              </p>

              <p>
                Failure to act may result in permanent account restriction.
              </p>

              <p>
                Sincerely,<br />
                Bank Security Team<br />
                Fraud Prevention Department
              </p>

            </div>
          </CardContent>
        </Card>

        {showEmailFeedback && (
          <Card className="border border-red-400 bg-red-50 p-6 max-w-3xl mx-auto">
            <h3 className="font-bold text-red-700 text-lg mb-4">
  {seniorMode
    ? "⚠ This message is an example of a scam"
    : "⚠ You Clicked a Phishing Link"}
</h3>

            <ul className="list-disc ml-6 space-y-2 text-red-800">
              <li>Sender domain is misspelled (bankk-alert.com)</li>
              <li>Creates urgency (24 hours deadline)</li>
              <li>Threatens account suspension</li>
              <li>External suspicious verification link</li>
            </ul>
            {seniorMode && (
      <p className="mt-4 text-sm text-red-700">
        Scammers often use fear and urgency to pressure people.
        You are safe here — this is only a learning example.
      </p>
    )}
            <Button
              onClick={() => {
                setShowEmailFeedback(false);
                setMode(null);
              }}
              className="w-full mt-6"
            >
              Return to Awareness Lab
            </Button>
          </Card>
        )}
      </div>
    );
  }

  /* =============================
     MAIN MENU
  ============================== */
  return (
<div className="space-y-6 min-h-[60vh]">
      <Card className="border-none shadow-lg bg-gradient-to-br from-purple-50 to-blue-50">
        <CardHeader>
          <CardTitle className={seniorMode ? "text-3xl" : "text-2xl"}>
            🎓 Awareness Lab
          </CardTitle>
          <CardDescription>
  Practice scam detection in a safe environment.
  Learn how real scams manipulate people every day.
            </CardDescription>
        </CardHeader>
      </Card>
          {seniorMode && (
      <div className="rounded-lg bg-yellow-50 border border-yellow-300 p-4">
        <p className="text-lg font-semibold">
          👴 Senior Guidance
        </p>
        <p className="text-base mt-1">
          This section shows examples of common scam tricks.
          These are only demonstrations. Nothing here is real.
        </p>
        <p className="text-base mt-1 text-muted-foreground">
          Take your time. You are safe while exploring.
        </p>
      </div>
    )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">

        {/* EMAIL PHISHING CARD */}
          <Card
    className="cursor-pointer hover:shadow-xl border-2 hover:border-blue-300"
    onClick={() => setMode("email")}
  >
          <CardHeader>
            <div className="p-3 rounded-lg bg-blue-100 w-fit">
<Lock className="h-6 w-6 shrink-0" />
            </div>
            <Badge variant="outline" className="w-fit">Phishing</Badge>
            <CardTitle>Email Phishing</CardTitle>
            <CardDescription>
              View a realistic phishing email example.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* WEBSITE PHISHING CARD */}
        {!seniorMode && (
    <Card
      className="cursor-pointer hover:shadow-xl border-2 hover:border-purple-300"
      onClick={() => setMode("website")}
    >
          <CardHeader>
            <div className="p-3 rounded-lg bg-purple-100 w-fit">
<AlertTriangle className="h-6 w-6 shrink-0" />            </div>
            <Badge variant="outline" className="w-fit">Website</Badge>
            <CardTitle>Website Phishing</CardTitle>
            <CardDescription>
              Interact with a fake login page simulation.
            </CardDescription>
          </CardHeader>
        </Card>)}

      </div>
    </div>
  );
}
