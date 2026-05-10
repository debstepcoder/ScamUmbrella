import { LEGITIMATE_DOMAINS, SUSPICIOUS_TLDS, RISK_LEVEL } from "../constants/scamPatterns";

/**
 * Analyzes a URL for scam/phishing indicators.
 * Returns risk level, findings, and a plain-language explanation.
 */
export function analyzeLink(rawUrl) {
  if (!rawUrl || rawUrl.trim().length === 0) {
    return { riskLevel: RISK_LEVEL.SAFE, findings: [], explanation: "No URL provided." };
  }

  // Ensure it has a protocol for parsing
  let urlString = rawUrl.trim();
  if (!urlString.startsWith("http://") && !urlString.startsWith("https://")) {
    urlString = "https://" + urlString;
  }

  let parsed;
  try {
    parsed = new URL(urlString);
  } catch {
    return {
      riskLevel: RISK_LEVEL.SUSPICIOUS,
      findings: ["Could not parse URL"],
      explanation: "This does not look like a valid web address.",
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  const findings = [];
  let score = 0;

  // Check 1: HTTP (not HTTPS)
  if (parsed.protocol === "http:") {
    findings.push("Uses insecure HTTP connection (no padlock)");
    score += 1;
  }

  // Check 2: Suspicious TLD
  const suspiciousTld = SUSPICIOUS_TLDS.find((tld) => hostname.endsWith(tld));
  if (suspiciousTld) {
    findings.push(`Uses suspicious domain extension: ${suspiciousTld}`);
    score += 2;
  }

  // Check 3: Brand impersonation / typosquatting
  const impersonation = checkBrandImpersonation(hostname);
  if (impersonation) {
    findings.push(impersonation.finding);
    score += impersonation.score;
  }

  // Check 4: Excessive subdomains (e.g. login.microsoft.com.verify.xyz)
  const parts = hostname.split(".");
  if (parts.length > 4) {
    findings.push(`Suspicious subdomain structure: ${hostname}`);
    score += 2;
  }

  // Check 5: IP address instead of domain
  const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (ipRegex.test(hostname)) {
    findings.push("URL uses a raw IP address instead of a domain name — highly suspicious");
    score += 3;
  }

  // Check 6: Lookalike characters (homograph)
  if (/[0оО1lI]/.test(hostname)) {
    findings.push("Domain may use lookalike characters (e.g. '0' instead of 'o', '1' instead of 'l')");
    score += 1;
  }

  // Check 7: Overly long URL
  if (rawUrl.length > 100) {
    findings.push("Unusually long URL — often used to hide the real destination");
    score += 1;
  }

  let riskLevel = RISK_LEVEL.SAFE;
  if (score >= 4) {
    riskLevel = RISK_LEVEL.SCAM;
  } else if (score >= 2) {
    riskLevel = RISK_LEVEL.SUSPICIOUS;
  }

  const explanation = buildLinkExplanation(riskLevel, hostname, findings, impersonation);

  return { riskLevel, findings, explanation, hostname };
}

function checkBrandImpersonation(hostname) {
  for (const [brand, legitimateDomains] of Object.entries(LEGITIMATE_DOMAINS)) {
    // Check if the hostname contains the brand name
    if (hostname.includes(brand)) {
      // Check if it's the actual legitimate domain
      const isLegitimate = legitimateDomains.some(
        (d) => hostname === d || hostname.endsWith("." + d)
      );
      if (!isLegitimate) {
        return {
          finding: `Impersonating "${brand.toUpperCase()}" — real domain is: ${legitimateDomains[0]}`,
          score: 4,
          brand,
          realDomain: legitimateDomains[0],
        };
      }
    }
  }
  return null;
}

function buildLinkExplanation(riskLevel, hostname, findings, impersonation) {
  if (riskLevel === RISK_LEVEL.SAFE && findings.length === 0) {
    return `✅ No obvious scam indicators found for: ${hostname}. Always stay cautious.`;
  }

  const findingsList = findings.map((f) => `• ${f}`).join("\n");

  if (riskLevel === RISK_LEVEL.SCAM) {
    let msg = `🚨 DANGEROUS LINK! Do NOT open this.\n\n${findingsList}`;
    if (impersonation) {
      msg += `\n\nThis site is pretending to be ${impersonation.brand.toUpperCase()}. The real website is: ${impersonation.realDomain}`;
    }
    return msg;
  }

  return `⚠️ Suspicious link detected. Proceed with extreme caution.\n\n${findingsList}`;
}
