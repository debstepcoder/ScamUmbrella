import { SCAM_PHRASES, HIGH_RISK_PHRASES, RISK_LEVEL } from "../constants/scamPatterns";

/**
 * Analyzes a transcript for scam indicators using rule-based detection.
 * Returns a structured result with risk level, matched phrases, and explanation.
 */
export function analyzeTranscript(transcript) {
  if (!transcript || transcript.trim().length === 0) {
    return { riskLevel: RISK_LEVEL.SAFE, matches: [], score: 0, explanation: "" };
  }

  const lower = transcript.toLowerCase();
  const matches = [];
  let score = 0;

  for (const phrase of SCAM_PHRASES) {
    if (lower.includes(phrase)) {
      const isHighRisk = HIGH_RISK_PHRASES.includes(phrase);
      matches.push({ phrase, highRisk: isHighRisk });
      score += isHighRisk ? 3 : 1;
    }
  }

  let riskLevel = RISK_LEVEL.SAFE;
  if (score >= 5 || matches.some((m) => m.highRisk)) {
    riskLevel = RISK_LEVEL.SCAM;
  } else if (score >= 2) {
    riskLevel = RISK_LEVEL.SUSPICIOUS;
  }

  const explanation = buildCallExplanation(riskLevel, matches);

  return { riskLevel, matches, score, explanation };
}

function buildCallExplanation(riskLevel, matches) {
  if (riskLevel === RISK_LEVEL.SAFE) return "No scam patterns detected. Stay alert.";

  const phrases = matches.map((m) => `"${m.phrase}"`).join(", ");

  if (riskLevel === RISK_LEVEL.SCAM) {
    return `⚠️ SCAM ALERT! This caller is using known scam tactics: ${phrases}. Hang up immediately. Do NOT install any software, share your screen, or pay anything.`;
  }

  return `⚠️ Suspicious call detected. Phrases flagged: ${phrases}. Be cautious — do not share personal information.`;
}
