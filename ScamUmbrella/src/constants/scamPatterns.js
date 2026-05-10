// Known scam phrases detected during live calls
export const SCAM_PHRASES = [
  // Authority impersonation
  "calling from microsoft",
  "calling from windows",
  "calling from apple",
  "calling from google",
  "calling from amazon",
  "calling from your bank",
  "we are from technical support",
  "this is windows support",
  "this is microsoft support",
  "certified technician",

  // Fear induction
  "your computer has been hacked",
  "your computer is infected",
  "we detected a virus",
  "hackers have access",
  "your data is at risk",
  "your account has been compromised",
  "your ip address has been blocked",
  "suspicious activity detected",
  "your computer is sending errors",
  "critical error",
  "your computer will be shut down",
  "your licence has expired",
  "your subscription has expired",

  // Remote access
  "install teamviewer",
  "install anydesk",
  "install logmein",
  "download this software",
  "give me remote access",
  "allow me to connect",
  "i will connect to your computer",
  "press windows key",
  "open command prompt",
  "type this command",
  "go to event viewer",

  // Payment demands
  "buy a gift card",
  "google play gift card",
  "amazon gift card",
  "itunes gift card",
  "pay with gift card",
  "send the card number",
  "wire the money",
  "pay in bitcoin",
  "pay in cryptocurrency",
  "processing fee",
  "registration fee",
  "upfront payment",

  // Urgency / pressure
  "act now",
  "immediately",
  "right now",
  "do not turn off your computer",
  "do not hang up",
  "this is urgent",
  "last warning",
  "your account will be deleted",
  "police will come",
  "you will be arrested",
  "legal action",
];

// High-risk phrases that alone almost confirm a scam
export const HIGH_RISK_PHRASES = [
  "buy a gift card",
  "install anydesk",
  "install teamviewer",
  "give me remote access",
  "pay in bitcoin",
  "you will be arrested",
  "calling from microsoft",
  "calling from windows",
];

// Known legitimate domains for brand impersonation checks
export const LEGITIMATE_DOMAINS = {
  microsoft: ["microsoft.com", "microsoftonline.com", "azure.com", "live.com", "outlook.com"],
  google: ["google.com", "gmail.com", "youtube.com", "googleapis.com"],
  apple: ["apple.com", "icloud.com", "itunes.com"],
  amazon: ["amazon.com", "amazon.in", "aws.amazon.com", "amazonaws.com"],
  iocl: ["iocl.com", "iocl.co.in"],
  sbi: ["sbi.co.in", "onlinesbi.sbi"],
  hdfc: ["hdfcbank.com", "hdfc.com"],
  icici: ["icicibank.com"],
  paypal: ["paypal.com"],
  irctc: ["irctc.co.in", "irctc.com"],
};

// Suspicious TLDs often used by scammers
export const SUSPICIOUS_TLDS = [
  ".xyz", ".top", ".click", ".link", ".live", ".online",
  ".site", ".space", ".info", ".biz", ".tk", ".ml", ".ga", ".cf",
];

// Scam risk levels
export const RISK_LEVEL = {
  SAFE: "safe",
  SUSPICIOUS: "suspicious",
  SCAM: "scam",
};
