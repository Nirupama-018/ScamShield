import { ScamType, ManipulationTactic, RedFlag, AnalysisResult } from '../types/scam';

interface ScamPattern {
  keywords: string[];
  urlPatterns: string[];
  tactics: ManipulationTactic[];
  baseScore: number;
}

const scamPatterns: Record<ScamType, ScamPattern> = {
  phishing: {
    keywords: ['verify', 'account suspended', 'click here', 'confirm identity', 'update payment', 'security alert', 'unusual activity'],
    urlPatterns: ['bit.ly', 'tinyurl', 'suspicious-link'],
    tactics: ['urgency', 'fear', 'authority'],
    baseScore: 85
  },
  investment: {
    keywords: ['guaranteed returns', 'risk-free', 'double your money', 'limited slots', 'exclusive opportunity', 'crypto', 'forex'],
    urlPatterns: ['invest', 'profit', 'trading'],
    tactics: ['greed', 'urgency', 'trust'],
    baseScore: 90
  },
  impersonation: {
    keywords: ['government agency', 'tax department', 'police', 'court', 'legal action', 'arrest warrant', 'fine'],
    urlPatterns: ['gov', 'official'],
    tactics: ['authority', 'fear', 'urgency'],
    baseScore: 88
  },
  romance: {
    keywords: ['love', 'soulmate', 'emergency funds', 'send money', 'medical emergency', 'stuck abroad'],
    urlPatterns: [],
    tactics: ['trust', 'urgency', 'fear'],
    baseScore: 80
  },
  'tech-support': {
    keywords: ['virus detected', 'computer infected', 'call support', 'microsoft', 'apple support', 'tech support'],
    urlPatterns: ['support', 'help'],
    tactics: ['fear', 'authority', 'urgency'],
    baseScore: 82
  },
  lottery: {
    keywords: ['won lottery', 'prize', 'congratulations', 'claim reward', 'lucky winner', 'jackpot'],
    urlPatterns: ['claim', 'prize', 'lottery'],
    tactics: ['greed', 'urgency', 'curiosity'],
    baseScore: 75
  },
  loan: {
    keywords: ['instant loan', 'no credit check', 'approved loan', 'urgent cash', 'easy approval'],
    urlPatterns: ['loan', 'finance', 'credit'],
    tactics: ['urgency', 'greed'],
    baseScore: 70
  },
  'package-delivery': {
    keywords: ['package', 'delivery failed', 'customs fee', 'shipping', 'parcel', 'redelivery'],
    urlPatterns: ['tracking', 'delivery', 'ship'],
    tactics: ['urgency', 'curiosity'],
    baseScore: 65
  },
  'job-scam': {
    keywords: ['work from home', 'earn money', 'no experience', 'easy money', 'recruitment', 'upfront fee'],
    urlPatterns: ['job', 'career', 'hiring'],
    tactics: ['greed', 'urgency'],
    baseScore: 72
  },
  safe: {
    keywords: [],
    urlPatterns: [],
    tactics: [],
    baseScore: 10
  }
};

const urgencyKeywords = ['immediately', 'urgent', 'now', 'today', 'expires', '24 hours', 'limited time'];
const authorityKeywords = ['official', 'government', 'police', 'bank', 'legal', 'authority'];
const fearKeywords = ['suspended', 'blocked', 'arrest', 'penalty', 'fine', 'lose', 'danger'];
const greedKeywords = ['free', 'win', 'prize', 'money', 'profit', 'reward', 'bonus'];
const trustKeywords = ['verified', 'secure', 'guaranteed', 'certified', 'approved'];
const curiosityKeywords = ['click to see', 'find out', 'discover', 'reveal', 'secret'];

function detectTactics(message: string): ManipulationTactic[] {
  const lowerMessage = message.toLowerCase();
  const tactics: ManipulationTactic[] = [];

  if (urgencyKeywords.some(keyword => lowerMessage.includes(keyword))) {
    tactics.push('urgency');
  }
  if (authorityKeywords.some(keyword => lowerMessage.includes(keyword))) {
    tactics.push('authority');
  }
  if (fearKeywords.some(keyword => lowerMessage.includes(keyword))) {
    tactics.push('fear');
  }
  if (greedKeywords.some(keyword => lowerMessage.includes(keyword))) {
    tactics.push('greed');
  }
  if (trustKeywords.some(keyword => lowerMessage.includes(keyword))) {
    tactics.push('trust');
  }
  if (curiosityKeywords.some(keyword => lowerMessage.includes(keyword))) {
    tactics.push('curiosity');
  }

  return tactics;
}

function findRedFlags(message: string, scamType: ScamType): RedFlag[] {
  const lowerMessage = message.toLowerCase();
  const redFlags: RedFlag[] = [];

  // Check for suspicious URLs
  if (/bit\.ly|tinyurl|shortened|click here|tap here/i.test(message)) {
    redFlags.push({
      text: 'Contains shortened or suspicious links',
      severity: 'high'
    });
  }

  // Check for urgency
  if (urgencyKeywords.some(keyword => lowerMessage.includes(keyword))) {
    redFlags.push({
      text: 'Creates artificial urgency to pressure immediate action',
      severity: 'high'
    });
  }

  // Check for personal information requests
  if (/password|pin|otp|cvv|card number|social security/i.test(message)) {
    redFlags.push({
      text: 'Requests sensitive personal or financial information',
      severity: 'high'
    });
  }

  // Check for monetary requests
  if (/send money|transfer|payment|pay now|bank details/i.test(message)) {
    redFlags.push({
      text: 'Requests direct money transfer or payment',
      severity: 'high'
    });
  }

  // Check for too-good-to-be-true claims
  if (/guaranteed|100%|risk-free|double|triple/i.test(message)) {
    redFlags.push({
      text: 'Makes unrealistic or too-good-to-be-true promises',
      severity: 'medium'
    });
  }

  // Check for poor grammar
  if (/\b(ur|u|pls|plz|asap)\b/i.test(message)) {
    redFlags.push({
      text: 'Contains informal language or poor grammar',
      severity: 'low'
    });
  }

  // Check for threat of consequences
  if (/suspended|blocked|arrest|legal action|penalty/i.test(message)) {
    redFlags.push({
      text: 'Threatens negative consequences to create fear',
      severity: 'high'
    });
  }

  return redFlags;
}

function calculateRiskScore(
  message: string,
  scamType: ScamType,
  tactics: ManipulationTactic[],
  redFlags: RedFlag[]
): number {
  let score = scamPatterns[scamType].baseScore;

  // Adjust based on tactics
  score += tactics.length * 3;

  // Adjust based on red flags
  redFlags.forEach(flag => {
    if (flag.severity === 'high') score += 5;
    else if (flag.severity === 'medium') score += 3;
    else score += 1;
  });

  // Cap at 99
  return Math.min(99, Math.max(5, score));
}

function classifyScamType(message: string): ScamType {
  const lowerMessage = message.toLowerCase();
  let maxScore = 0;
  let detectedType: ScamType = 'safe';

  Object.entries(scamPatterns).forEach(([type, pattern]) => {
    if (type === 'safe') return;

    let score = 0;
    pattern.keywords.forEach(keyword => {
      if (lowerMessage.includes(keyword)) {
        score += 10;
      }
    });

    pattern.urlPatterns.forEach(urlPattern => {
      if (lowerMessage.includes(urlPattern)) {
        score += 5;
      }
    });

    if (score > maxScore) {
      maxScore = score;
      detectedType = type as ScamType;
    }
  });

  return maxScore > 15 ? detectedType : 'safe';
}

function generateExplanation(scamType: ScamType, seniorMode: boolean): string {
  const explanations: Record<ScamType, { normal: string; senior: string }> = {
    phishing: {
      normal: 'This appears to be a phishing attempt designed to steal your personal information or login credentials by impersonating a legitimate organization.',
      senior: 'This message is trying to trick you into giving away your passwords or personal information by pretending to be from a company you know. It\'s like someone wearing a mask to steal from you.'
    },
    investment: {
      normal: 'This is likely an investment scam promising unrealistic returns. These schemes often result in complete loss of invested funds.',
      senior: 'This message promises to make you lots of money very quickly. In real life, making money takes time and effort. These promises are fake and will steal your money.'
    },
    impersonation: {
      normal: 'This message impersonates a government agency or authority figure to intimidate you into taking hasty action.',
      senior: 'Someone is pretending to be from the government or police to scare you. Real government offices send official letters, not threatening text messages.'
    },
    romance: {
      normal: 'This exhibits characteristics of a romance scam, where fraudsters build fake relationships to manipulate victims into sending money.',
      senior: 'This person may be pretending to care about you to get your money. Real friends and family won\'t pressure you to send money urgently.'
    },
    'tech-support': {
      normal: 'This is a tech support scam falsely claiming your device has issues to trick you into paying for unnecessary services or installing malware.',
      senior: 'This message is lying about problems with your computer or phone. Real tech companies don\'t send scary messages like this. Your device is fine.'
    },
    lottery: {
      normal: 'This is a lottery or prize scam. You cannot win a lottery you didn\'t enter, and legitimate prizes never require upfront payments.',
      senior: 'This says you won a prize, but you can\'t win something you didn\'t enter. Real prizes are free - you never have to pay to receive them.'
    },
    loan: {
      normal: 'This appears to be a predatory loan scam offering quick money with hidden fees or identity theft intent.',
      senior: 'This offers you money, but it\'s a trap. They might steal your information or charge you large hidden fees. Banks don\'t offer instant loans through messages.'
    },
    'package-delivery': {
      normal: 'This is a delivery scam attempting to collect fees or personal information by claiming you have a pending package.',
      senior: 'This message says you have a package waiting, but it\'s fake. If you ordered something, the real company will contact you properly, not through suspicious messages.'
    },
    'job-scam': {
      normal: 'This is an employment scam offering easy money for little work, often requiring upfront fees or personal information.',
      senior: 'This offers an easy job making lots of money. Real jobs require interviews and don\'t ask you to pay money first. This is fake.'
    },
    safe: {
      normal: 'This message appears to be legitimate and doesn\'t exhibit typical scam characteristics.',
      senior: 'This message looks safe and real. No warning signs detected.'
    }
  };

  return seniorMode 
    ? explanations[scamType].senior 
    : explanations[scamType].normal;
}

function generateSafetyGuidance(scamType: ScamType, seniorMode: boolean): string[] {
  const baseGuidance = [
    'Do not click any links in the message',
    'Do not reply or engage with the sender',
    'Do not share personal or financial information',
    'Delete the message immediately'
  ];

  const specificGuidance: Record<ScamType, string[]> = {
    phishing: [
      'Contact the organization directly using official contact information',
      'Check your account by logging in through the official website',
      'Report this to the organization being impersonated'
    ],
    investment: [
      'Verify investment opportunities through official financial regulators',
      'Consult with a licensed financial advisor',
      'Remember: if it sounds too good to be true, it probably is'
    ],
    impersonation: [
      'Government agencies communicate through official mail',
      'Verify any claims by calling official phone numbers',
      'Report this to local authorities'
    ],
    romance: [
      'Never send money to someone you haven\'t met in person',
      'Be cautious of quick emotional attachments online',
      'Discuss with trusted friends or family'
    ],
    'tech-support': [
      'Tech companies don\'t send unsolicited warnings',
      'Run antivirus software if concerned',
      'Contact official support through verified channels'
    ],
    lottery: [
      'You cannot win a lottery you didn\'t enter',
      'Legitimate prizes never require payment',
      'Report to consumer protection authorities'
    ],
    loan: [
      'Legitimate lenders don\'t operate through text messages',
      'Check lender credentials with financial authorities',
      'Never pay upfront fees for loan approvals'
    ],
    'package-delivery': [
      'Check tracking numbers on official courier websites',
      'Legitimate couriers don\'t request payment via text',
      'Contact the courier directly if unsure'
    ],
    'job-scam': [
      'Legitimate employers don\'t require upfront payments',
      'Research the company through official sources',
      'Be wary of jobs promising easy money'
    ],
    safe: [
      'Stay vigilant and trust your instincts',
      'Verify sender identity if requesting sensitive actions'
    ]
  };

  if (seniorMode) {
    return [
      '❌ Do NOT click any links',
      '❌ Do NOT reply to this message',
      '❌ Do NOT share your passwords or bank details',
      '✅ Delete this message',
      '✅ Tell a family member or friend',
      ...specificGuidance[scamType].map(g => '✅ ' + g)
    ];
  }

  return [...baseGuidance, ...specificGuidance[scamType]];
}

export function analyzeMessage(message: string, seniorMode: boolean = false): AnalysisResult {
  // Classify scam type
  const scamType = classifyScamType(message);

  // Detect manipulation tactics
  const tactics = detectTactics(message);

  // Find red flags
  const redFlags = findRedFlags(message, scamType);

  // Calculate risk score
  const riskScore = calculateRiskScore(message, scamType, tactics, redFlags);

  // Generate explanation and guidance
  const explanation = generateExplanation(scamType, seniorMode);
  const safetyGuidance = generateSafetyGuidance(scamType, seniorMode);

  return {
    scamType,
    riskScore,
    tactics,
    redFlags,
    explanation,
    safetyGuidance,
    originalMessage: message,
    timestamp: new Date()
  };
}
