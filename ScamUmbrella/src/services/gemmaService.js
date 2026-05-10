/**
 * GemmaService — sends transcript/URL to a local Gemma 4 server
 * (llama.cpp, Ollama, or LM Studio running locally on device/desktop)
 *
 * During development: falls back gracefully if server is not running.
 */

const GEMMA_SERVER_URL = "http://localhost:11434/api/generate"; // Ollama default
const GEMMA_MODEL = "gemma3:4b"; // Ollama model tag

const CALL_SYSTEM_PROMPT = `You are ScamUmbrella, an AI assistant that protects people from tech support scams and phone fraud.

Analyze the following phone call transcript and determine if it is a scam.

Tech support scammers typically:
- Claim to be from Microsoft, Windows, Apple, Amazon, or a bank
- Say your computer has viruses or has been hacked
- Ask you to install remote access software (TeamViewer, AnyDesk)
- Ask for payment via gift cards, cryptocurrency, or wire transfer
- Use fear and urgency to pressure victims
- Ask for upfront fees or "registration" payments

Respond in JSON with this exact format:
{
  "riskLevel": "safe" | "suspicious" | "scam",
  "confidence": 0-100,
  "redFlags": ["list of specific red flags found"],
  "explanation": "Plain language explanation a non-technical person can understand",
  "advice": "What the person should do right now"
}`;

const LINK_SYSTEM_PROMPT = `You are ScamUmbrella, an AI assistant that protects people from scam websites and phishing links.

Analyze the following URL and determine if it is likely a scam or phishing site.

Look for:
- Brand impersonation (fake Microsoft, bank, government sites)
- Typosquatting (one character different from real domain)
- Suspicious domain extensions
- Deceptive subdomain tricks (e.g. microsoft.com.verify.xyz)
- IP addresses instead of domain names

Respond in JSON with this exact format:
{
  "riskLevel": "safe" | "suspicious" | "scam",
  "confidence": 0-100,
  "redFlags": ["list of specific red flags"],
  "explanation": "Plain language explanation a non-technical person can understand",
  "realWebsite": "The real website URL if impersonation is detected, or null"
}`;

export async function analyzeCallWithGemma(transcript) {
  const prompt = `${CALL_SYSTEM_PROMPT}\n\nCall transcript:\n"${transcript}"`;
  return await queryGemma(prompt);
}

export async function analyzeLinkWithGemma(url) {
  const prompt = `${LINK_SYSTEM_PROMPT}\n\nURL to analyze:\n"${url}"`;
  return await queryGemma(prompt);
}

async function queryGemma(prompt) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000); // 15s timeout

    const response = await fetch(GEMMA_SERVER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: GEMMA_MODEL,
        prompt,
        stream: false,
        format: "json",
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Gemma server error: ${response.status}`);
    }

    const data = await response.json();
    const parsed = JSON.parse(data.response);
    return { success: true, result: parsed };
  } catch (error) {
    // Gemma server not available — graceful fallback to rule-based only
    return { success: false, error: error.message };
  }
}
