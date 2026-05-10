import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Clipboard,
  Linking,
  Share,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ExpoClipboard from "expo-clipboard";
import { analyzeLink } from "../services/linkChecker";
import { analyzeLinkWithGemma } from "../services/gemmaService";
import AlertBanner from "../components/AlertBanner";
import { RISK_LEVEL } from "../constants/scamPatterns";

const EXAMPLE_URLS = [
  "http://ioc1.com/dealership-registration",
  "https://microsoft-support-helpdesk.xyz/fix",
  "https://login.sbi.co.in.secure-verify.top/netbanking",
  "https://google.com",
  "https://amaz0n.com/gift-card-payment",
];

export default function LinkShieldScreen() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [gemmaAvailable, setGemmaAvailable] = useState(false);

  async function handleAnalyze(inputUrl) {
    const target = (inputUrl || url).trim();
    if (!target) return;

    setIsAnalyzing(true);
    setResult(null);

    // Rule-based first (instant)
    const ruleResult = analyzeLink(target);
    setResult(ruleResult);

    // Gemma enhancement
    const gemmaResult = await analyzeLinkWithGemma(target);
    setIsAnalyzing(false);

    if (gemmaResult.success && gemmaResult.result) {
      setGemmaAvailable(true);
      setResult({
        ...ruleResult,
        riskLevel: gemmaResult.result.riskLevel,
        explanation: gemmaResult.result.explanation,
        findings: [
          ...ruleResult.findings,
          ...(gemmaResult.result.redFlags || []).filter(
            (f) => !ruleResult.findings.includes(f)
          ),
        ],
        realWebsite: gemmaResult.result.realWebsite,
      });
    }
  }

  async function pasteFromClipboard() {
    const text = await ExpoClipboard.getStringAsync();
    if (text) {
      setUrl(text.trim());
    }
  }

  function loadExample(exUrl) {
    setUrl(exUrl);
    handleAnalyze(exUrl);
  }

  function reportScam() {
    Linking.openURL("https://cybercrime.gov.in/");
  }

  function clearAll() {
    setUrl("");
    setResult(null);
    setGemmaAvailable(false);
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.title}>🔗 Link Shield</Text>
          {gemmaAvailable && (
            <View style={styles.gemmaBadge}>
              <Text style={styles.gemmaBadgeText}>Gemma 4 ✓</Text>
            </View>
          )}
        </View>
        <Text style={styles.subtitle}>
          Got a suspicious link via SMS, WhatsApp, or email? Paste it here before opening.
        </Text>

        {/* URL Input */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Paste or type a URL..."
            placeholderTextColor="#555"
            value={url}
            onChangeText={setUrl}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            returnKeyType="done"
            onSubmitEditing={() => handleAnalyze()}
          />
          <TouchableOpacity style={styles.pasteButton} onPress={pasteFromClipboard}>
            <Ionicons name="clipboard-outline" size={22} color="#3498db" />
          </TouchableOpacity>
        </View>

        {/* Analyze Button */}
        <TouchableOpacity
          style={[styles.analyzeButton, !url.trim() && styles.analyzeButtonDisabled]}
          onPress={() => handleAnalyze()}
          disabled={!url.trim() || isAnalyzing}
        >
          <Ionicons name="shield-checkmark-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.analyzeButtonText}>
            {isAnalyzing ? "Analyzing..." : "Check This Link"}
          </Text>
        </TouchableOpacity>

        {/* Result */}
        {result && (
          <>
            <AlertBanner
              riskLevel={result.riskLevel}
              explanation={result.explanation}
              findings={result.findings}
            />

            {result.realWebsite && (
              <View style={styles.realSiteBox}>
                <Text style={styles.realSiteLabel}>✅ Real website is:</Text>
                <Text style={styles.realSiteUrl}>{result.realWebsite}</Text>
              </View>
            )}

            {result.riskLevel === RISK_LEVEL.SCAM && (
              <TouchableOpacity style={styles.reportButton} onPress={reportScam}>
                <Ionicons name="flag-outline" size={18} color="#fff" style={{ marginRight: 6 }} />
                <Text style={styles.reportButtonText}>Report to Cyber Crime Portal</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.clearButton} onPress={clearAll}>
              <Text style={styles.clearButtonText}>Clear & Check Another</Text>
            </TouchableOpacity>
          </>
        )}

        {isAnalyzing && !result && (
          <Text style={styles.analyzingText}>🔍 Scanning link...</Text>
        )}

        {/* Example URLs */}
        <View style={styles.examplesSection}>
          <Text style={styles.examplesTitle}>Try these examples:</Text>
          {EXAMPLE_URLS.map((ex, i) => (
            <TouchableOpacity key={i} style={styles.exampleRow} onPress={() => loadExample(ex)}>
              <Ionicons name="link-outline" size={14} color="#555" style={{ marginRight: 6 }} />
              <Text style={styles.exampleText} numberOfLines={1}>{ex}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0d0d" },
  scrollContent: { padding: 20 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 6 },
  title: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  subtitle: { color: "#aaa", fontSize: 14, lineHeight: 20, marginBottom: 24 },
  gemmaBadge: { backgroundColor: "#1a3a5c", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  gemmaBadgeText: { color: "#3498db", fontSize: 12, fontWeight: "600" },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#333",
    paddingRight: 10,
    marginBottom: 14,
  },
  input: {
    flex: 1,
    color: "#fff",
    fontSize: 14,
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  pasteButton: { padding: 6 },
  analyzeButton: {
    backgroundColor: "#1e3a5f",
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#2a5a8f",
  },
  analyzeButtonDisabled: { opacity: 0.4 },
  analyzeButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  analyzingText: { color: "#3498db", textAlign: "center", marginTop: 16, fontSize: 15 },
  realSiteBox: {
    backgroundColor: "#0d1f0d",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#2ecc71",
  },
  realSiteLabel: { color: "#2ecc71", fontSize: 13, marginBottom: 4 },
  realSiteUrl: { color: "#fff", fontSize: 15, fontWeight: "bold" },
  reportButton: {
    backgroundColor: "#5a1a1a",
    borderRadius: 10,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e74c3c",
  },
  reportButtonText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  clearButton: {
    alignItems: "center",
    paddingVertical: 12,
    marginBottom: 20,
  },
  clearButtonText: { color: "#555", fontSize: 14 },
  examplesSection: { marginTop: 20 },
  examplesTitle: { color: "#555", fontSize: 13, marginBottom: 10 },
  exampleRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
  },
  exampleText: { color: "#444", fontSize: 13, flex: 1 },
  spacer: { height: 40 },
});
