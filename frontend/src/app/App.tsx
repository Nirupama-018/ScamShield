import { useState, useEffect } from 'react';
import { FloatingQuickAccessBall } from "./components/FloatingQuickAccessBall";
import { QuickAnalyzeModal } from "./components/QuickAnalyzeModal";
import { Shield, Users, GraduationCap, Menu, X } from 'lucide-react';
import { Button } from './components/ui/button';
import { Switch } from './components/ui/switch';
import { Label } from './components/ui/label';
import { MultimodalInput } from './components/MultimodalInput';
import { ResultDisplay } from './components/ResultDisplay';
import { CommunityRadar } from './components/CommunityRadar';
import AwarenessLab from './components/AwarenessLab';
import { analyzeMessage } from './utils/scamAnalyzer';
import { generateMockCommunityReports, analyzeThreatTrends, getDistrictStats } from './utils/communityData';
import { AnalysisResult } from './types/scam';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { analyzeWithAI, reportToRadar } from './utils/api';
import { Toaster } from './components/ui/sonner';


type NavSection = 'analyze' | 'community' | 'awareness';

export default function App() {
  const [seniorMode, setSeniorMode] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [communityReports] = useState(() => generateMockCommunityReports());
  const [activeSection, setActiveSection] = useState<NavSection>('analyze');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const threatTrends = analyzeThreatTrends(communityReports);
  const districtStats = getDistrictStats(communityReports);

  useEffect(() => {
    if (seniorMode) {
      toast.info('Senior Mode Enabled', {
        description: 'Larger text and simplified explanations activated'
      });
    }
  }, [seniorMode]);

  const handleAnalyze = async (content: string, type: string, district: string) => {
  setIsAnalyzing(true);
  
  try {
    // 1. Call your Python AI Service
    const aiData = await analyzeWithAI(content);
    
    // 2. Map Python keys (snake_case) to React keys (camelCase)
    const result: AnalysisResult = {
      scamType: aiData.scam_type, 
      riskScore: aiData.score,
      tactics: aiData.psychological_tactics,
      redFlags: [], // LLM doesn't provide this yet, so we pass empty array
      explanation: aiData.explanation,
      safetyGuidance: [aiData.suggested_action],
      originalMessage: content,
      timestamp: new Date()
    };

    setAnalysisResult(result);

    // 3. Automatically send the data to your Radar Service database
    await reportToRadar({
  message_text: content,
  scam_type: aiData.scam_type,
  risk_score: aiData.score,
  psychological_tactics: aiData.psychological_tactics,
  district: district
});
toast.success("Analysis Complete", {
  description: "Report added to Community Radar. You just helped protect others."
});

    if (result.riskScore >= 60) {
      toast.error('High Risk Detected!');
    } else {
      toast.success('Analysis Complete');
    }

    // Smooth scroll to the result card
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

  } catch (error) {
    console.error("Connection Error:", error);
    toast.error("Service Error", {
      description: "Please check if your Python services and ngrok are active."
    });
  } finally {
    setIsAnalyzing(false);
  }
};
const handleQuickAnalyze = async (content: string) => {
  await handleAnalyze(content, "text", "Unknown");
};

  const navItems = [
    { id: 'analyze' as NavSection, label: 'Analyze', icon: Shield },
    { id: 'community' as NavSection, label: 'Community Radar', icon: Users },
    { id: 'awareness' as NavSection, label: 'Awareness Lab', icon: GraduationCap }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Toaster />
      
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="relative">
                <Shield className="h-8 w-8 text-blue-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
              </div>
              <div>
                <h1 className={`font-bold text-blue-600 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                  ScamShield
                </h1>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? 'default' : 'ghost'}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center gap-2 ${seniorMode ? 'text-base px-6 h-12' : ''}`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Button>
              ))}
            </nav>

            {/* Senior Mode Toggle & Mobile Menu */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2">
                <Label 
                  htmlFor="senior-mode" 
                  className={`cursor-pointer whitespace-nowrap ${seniorMode ? 'text-base font-semibold' : 'text-sm'}`}
                >
                  👴 Senior
                </Label>
                <Switch
                  id="senior-mode"
                  checked={seniorMode}
                  onCheckedChange={setSeniorMode}
                />
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden border-t"
              >
                <div className="py-4 space-y-2">
                  {navItems.map((item) => (
                    <Button
                      key={item.id}
                      variant={activeSection === item.id ? 'default' : 'ghost'}
                      onClick={() => {
                        setActiveSection(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className="w-full justify-start gap-2"
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  ))}
                  
                  <div className="flex sm:hidden items-center justify-between pt-4 px-4 border-t">
                    <Label htmlFor="senior-mode-mobile" className="cursor-pointer">
                      👴 Senior Mode
                    </Label>
                    <Switch
                      id="senior-mode-mobile"
                      checked={seniorMode}
                      onCheckedChange={setSeniorMode}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        {seniorMode && (
    <div className="mb-4 rounded-lg bg-yellow-50 border border-yellow-300 p-4">
      <p className="font-semibold text-yellow-900">
        👴 Senior Protection Mode Active
      </p>
      <p className="text-sm text-yellow-800">
        Explanations are simplified and safer actions are highlighted.
      </p>
    </div>
  )}
        <AnimatePresence mode="wait">
          {/* Analyze Section */}
          {activeSection === 'analyze' && (
            <motion.div
              key="analyze"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <MultimodalInput 
                onAnalyze={handleAnalyze}
                isLoading={isAnalyzing}
                seniorMode={seniorMode}
              />

              {analysisResult && (
                <div id="results">
                  <ResultDisplay result={analysisResult} seniorMode={seniorMode} />
                </div>
              )}
            </motion.div>
          )}

          {/* Community Radar Section */}
          {activeSection === 'community' && (
            <motion.div
              key="community"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
<CommunityRadar
  trends={threatTrends}
  districtStats={districtStats}
  seniorMode={seniorMode}
/>            </motion.div>
          )}

          {/* Awareness Lab Section */}
          {activeSection === 'awareness' && (
            <motion.div
              key="awareness"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <AwarenessLab seniorMode={seniorMode} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className={`font-semibold text-gray-900 ${seniorMode ? 'text-lg' : 'text-sm'}`}>
                ScamShield 
              </p>
              <p className={`text-muted-foreground ${seniorMode ? 'text-base' : 'text-xs'}`}>
                AI-Powered Cyber Scam Intelligence Platform
              </p>
            </div>
            <div className={`text-muted-foreground text-center md:text-right ${seniorMode ? 'text-base' : 'text-xs'}`}>
              <p>Community-Driven • Real-Time Protection</p>
              <p className="mt-1">Stay vigilant. Report scams. Protect others.</p>
            </div>
          </div>
        </div>
      </footer>
      {/* Floating Quick Access Ball */}
      <FloatingQuickAccessBall
        onOpen={() => setQuickOpen(true)}
        seniorMode={seniorMode}
      />

      {/* Quick Analyze Modal */}
      {quickOpen && (
        <QuickAnalyzeModal
          onClose={() => setQuickOpen(false)}
          onAnalyze={handleQuickAnalyze}
          seniorMode={seniorMode}
        />
      )}
    </div>
  );
}
