import { Shield } from "lucide-react";

interface FloatingQuickAccessBallProps {
  onOpen: () => void;
  seniorMode: boolean;
}

export function FloatingQuickAccessBall({
  onOpen,
  seniorMode
}: FloatingQuickAccessBallProps) {
  return (
    <button
      onClick={onOpen}
      className={`
        fixed bottom-6 right-6 z-50
        rounded-full shadow-xl
        bg-blue-600 hover:bg-blue-700
        text-white flex items-center justify-center
        transition-all
        ${seniorMode ? "h-20 w-20" : "h-14 w-14"}
      `}
      aria-label="Open ScamShield Quick Check"
    >
      <Shield className={seniorMode ? "h-10 w-10" : "h-6 w-6"} />
    </button>
  );
}