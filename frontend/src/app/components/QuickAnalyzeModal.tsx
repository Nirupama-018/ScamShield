import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { X } from "lucide-react";

interface QuickAnalyzeModalProps {
  onClose: () => void;
  onAnalyze: (content: string) => void;
  seniorMode: boolean;
}

export function QuickAnalyzeModal({
  onClose,
  onAnalyze,
  seniorMode
}: QuickAnalyzeModalProps) {
  const [text, setText] = useState("");

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
      <div
        className={`
          bg-white rounded-xl shadow-xl w-full max-w-md
          p-6 space-y-4
          ${seniorMode ? "text-lg" : "text-base"}
        `}
      >
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="font-semibold">
            🔍 Quick Scam Check
          </h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        {/* Guidance */}
        {seniorMode && (
          <p className="text-sm text-muted-foreground">
            Paste the suspicious message below.  
            This is safe and only for checking.
          </p>
        )}

        {/* Input */}
        <Textarea
          rows={seniorMode ? 8 : 5}
          placeholder="Paste suspicious message here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            className="flex-1"
            onClick={() => {
              if (text.trim()) {
                onAnalyze(text);
                onClose();
              }
            }}
          >
            Analyze
          </Button>

          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}