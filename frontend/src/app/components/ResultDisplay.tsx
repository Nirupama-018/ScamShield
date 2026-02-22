import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Progress } from './ui/progress';
import { 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Clock,
  Brain,
  Flag
} from 'lucide-react';
import { AnalysisResult } from '../types/scam';
import { motion } from 'motion/react';

interface ResultDisplayProps {
  result: AnalysisResult;
  seniorMode: boolean;
}

const scamTypeLabels: Record<string, string> = {
  phishing: 'Phishing Attack',
  investment: 'Investment Scam',
  impersonation: 'Authority Impersonation',
  romance: 'Romance Scam',
  'tech-support': 'Tech Support Scam',
  lottery: 'Lottery/Prize Scam',
  loan: 'Loan Scam',
  'package-delivery': 'Delivery Scam',
  'job-scam': 'Employment Scam',
  safe: 'No Threat Detected'
};

const tacticLabels: Record<string, { label: string; icon: string }> = {
  urgency: { label: 'Artificial Urgency', icon: '⏰' },
  authority: { label: 'False Authority', icon: '👮' },
  fear: { label: 'Fear Tactics', icon: '😨' },
  greed: { label: 'Greed Appeal', icon: '💰' },
  trust: { label: 'Trust Exploitation', icon: '🤝' },
  curiosity: { label: 'Curiosity Bait', icon: '🔍' }
};

export function ResultDisplay({ result, seniorMode }: ResultDisplayProps) {
  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-red-600';
    if (score >= 60) return 'text-orange-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getRiskBgColor = (score: number) => {
    if (score >= 80) return 'bg-red-100 border-red-300';
    if (score >= 60) return 'bg-orange-100 border-orange-300';
    if (score >= 40) return 'bg-yellow-100 border-yellow-300';
    return 'bg-green-100 border-green-300';
  };

  const getRiskLabel = (score: number) => {
    if (score >= 80) return 'CRITICAL THREAT';
    if (score >= 60) return 'HIGH RISK';
    if (score >= 40) return 'MODERATE RISK';
    if (score >= 20) return 'LOW RISK';
    return 'SAFE';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Risk Score Card */}
      <Card className={`border-2 shadow-lg ${getRiskBgColor(result.riskScore)}`}>
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              {result.riskScore >= 60 ? (
                <div className="p-3 bg-red-100 rounded-lg">
                  <ShieldAlert className={`h-10 w-10 ${getRiskColor(result.riskScore)}`} />
                </div>
              ) : result.riskScore >= 20 ? (
                <div className="p-3 bg-orange-100 rounded-lg">
                  <AlertTriangle className={`h-10 w-10 ${getRiskColor(result.riskScore)}`} />
                </div>
              ) : (
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
              )}
              <div>
                <CardTitle className={seniorMode ? 'text-4xl' : 'text-3xl'}>
                  {result.riskScore}%
                </CardTitle>
                <CardDescription className={`${getRiskColor(result.riskScore)} font-bold ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                  {getRiskLabel(result.riskScore)}
                </CardDescription>
              </div>
            </div>
            <Badge 
              variant={result.scamType === 'safe' ? 'default' : 'destructive'}
              className={seniorMode ? 'text-lg px-5 py-2' : 'text-base px-4 py-1.5'}
            >
              {scamTypeLabels[result.scamType]}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={result.riskScore} className="h-3" />
        </CardContent>
      </Card>

      {/* Explanation Card */}
      <Card className="shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Brain className="h-5 w-5 text-blue-600" />
            </div>
            <CardTitle className={seniorMode ? 'text-2xl' : 'text-xl'}>
              {seniorMode ? 'What This Means' : 'AI Analysis'}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className={`text-gray-700 ${seniorMode ? 'text-xl leading-relaxed' : 'text-base leading-relaxed'}`}>
            {result.explanation}
          </p>
        </CardContent>
      </Card>

      {/* Manipulation Tactics */}
      {result.tactics.length > 0 && (
        <Card className="shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
              </div>
              <CardTitle className={seniorMode ? 'text-2xl' : 'text-xl'}>
                {seniorMode ? 'Tricks Being Used' : 'Manipulation Tactics Detected'}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {result.tactics.map((tactic, index) => (
                <motion.div
                  key={tactic}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-orange-50 border border-orange-200 rounded-lg"
                >
                  <div className={`flex items-center gap-3 ${seniorMode ? 'text-lg' : 'text-base'}`}>
                    <span className="text-3xl">{tacticLabels[tactic].icon}</span>
                    <span className="font-semibold text-gray-900">{tacticLabels[tactic].label}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Red Flags */}
      {result.redFlags.length > 0 && (
        <Card className="shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <Flag className="h-5 w-5 text-red-600" />
              </div>
              <CardTitle className={seniorMode ? 'text-2xl' : 'text-xl'}>
                {seniorMode ? 'Warning Signs' : 'Red Flags Identified'}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {result.redFlags.map((flag, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg"
                >
                  <Badge 
                    variant={flag.severity === 'high' ? 'destructive' : flag.severity === 'medium' ? 'default' : 'secondary'}
                    className={seniorMode ? 'text-sm mt-0.5' : 'text-xs mt-0.5'}
                  >
                    {flag.severity.toUpperCase()}
                  </Badge>
                  <p className={`flex-1 text-gray-900 ${seniorMode ? 'text-lg' : 'text-base'}`}>
                    {flag.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Safety Guidance */}
      <Card className="border-2 border-green-300 bg-green-50 shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </div>
            <CardTitle className={`text-green-900 ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
              {seniorMode ? 'What You Should Do' : 'Safety Guidance'}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {result.safetyGuidance.map((guidance, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-start gap-3 text-green-900 p-2 ${seniorMode ? 'text-lg' : 'text-base'}`}
              >
                <span className={`${seniorMode ? 'text-2xl' : 'text-xl'} flex-shrink-0`}>
                  {guidance.startsWith('✅') || guidance.startsWith('❌') ? '' : '•'}
                </span>
                <span className={seniorMode ? 'font-medium' : ''}>{guidance}</span>
              </motion.li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Timestamp */}
      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <Clock className="h-4 w-4" />
        <span>Analyzed at {result.timestamp.toLocaleTimeString()}</span>
      </div>
    </motion.div>
  );
}