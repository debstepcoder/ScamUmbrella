import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { RISK_LEVEL } from "../constants/scamPatterns";

const COLORS = {
  [RISK_LEVEL.SAFE]: { bg: "#1a3a1a", border: "#2ecc71", text: "#2ecc71", icon: "✅" },
  [RISK_LEVEL.SUSPICIOUS]: { bg: "#3a2e00", border: "#f39c12", text: "#f39c12", icon: "⚠️" },
  [RISK_LEVEL.SCAM]: { bg: "#3a0000", border: "#e74c3c", text: "#e74c3c", icon: "🚨" },
};

const LABELS = {
  [RISK_LEVEL.SAFE]: "SAFE",
  [RISK_LEVEL.SUSPICIOUS]: "SUSPICIOUS",
  [RISK_LEVEL.SCAM]: "SCAM DETECTED",
};

export default function AlertBanner({ riskLevel, explanation, findings = [] }) {
  if (!riskLevel) return null;

  const color = COLORS[riskLevel] || COLORS[RISK_LEVEL.SAFE];

  return (
    <View style={[styles.container, { backgroundColor: color.bg, borderColor: color.border }]}>
      <View style={styles.header}>
        <Text style={styles.icon}>{color.icon}</Text>
        <Text style={[styles.label, { color: color.text }]}>{LABELS[riskLevel]}</Text>
      </View>

      {explanation ? (
        <Text style={styles.explanation}>{explanation}</Text>
      ) : null}

      {findings && findings.length > 0 && (
        <View style={styles.findingsContainer}>
          <Text style={[styles.findingsTitle, { color: color.text }]}>Red Flags:</Text>
          {findings.map((f, i) => (
            <Text key={i} style={styles.finding}>
              • {typeof f === "object" ? f.phrase : f}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginVertical: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: {
    fontSize: 22,
    marginRight: 8,
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  explanation: {
    color: "#e0e0e0",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  findingsContainer: {
    marginTop: 10,
  },
  findingsTitle: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 4,
  },
  finding: {
    color: "#ccc",
    fontSize: 13,
    lineHeight: 19,
  },
});
