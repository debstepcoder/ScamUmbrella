import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Vibration,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAudioRecorder } from "../hooks/useAudioRecorder";
import { analyzeTranscript } from "../services/scamDetector";
import { analyzeCallWithGemma } from "../services/gemmaService";
import AlertBanner from "../components/AlertBanner";
import { RISK_LEVEL } from "../constants/scamPatterns";

// Simulated transcript lines for demo (replace with real Whisper STT output)
const DEMO_TRANSCRIPT_LINES = [
  "Hello, this is calling from Microsoft Windows support.",
  "We have detected that your computer has been hacked.",
  "There are 47 viruses on your system right now.",
  "You need to install AnyDesk so I can fix this for you.",
  "After that, you will need to pay a processing fee of 5000 rupees.",
  "Please buy a Google Play gift card and share the number with me.",
];

export default function CallShieldScreen() {
  const { isRecording, error: recError, startRecording, stopRecording, requestPermission } =
    useAudioRecorder();

  const [transcript, setTranscript] = useState("");
  const [manualInput, setManualInput] = useState("");
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [gemmaAvailable, setGemmaAvailable] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const demoIntervalRef = useRef(null);
  const demoLineIndex = useRef(0);
  const scrollRef = useRef(null);

  // Check Gemma availability on mount
  useEffect(() => {
    requestPermission();
  }, []);

  // Auto-scroll transcript
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollToEnd({ animated: true });
    }
  }, [transcript]);

  // Analyze whenever transcript updates
  useEffect(() => {
    if (transcript.trim().length > 10) {
      runAnalysis(transcript);
    }
  }, [transcript]);

  async function runAnalysis(text) {
    // Rule-based first (instant)
    const ruleResult = analyzeTranscript(text);
    setAnalysisResult(ruleResult);

    // Trigger vibration on scam detection
    if (ruleResult.riskLevel === RISK_LEVEL.SCAM) {
      Vibration.vibrate([0, 400, 200, 400]);
    }

    // Then try Gemma for richer explanation
    setIsAnalyzing(true);
    const gemmaResult = await analyzeCallWithGemma(text);
    setIsAnalyzing(false);

    if (gemmaResult.success && gemmaResult.result) {
      setGemmaAvailable(true);
      setAnalysisResult({
        riskLevel: gemmaResult.result.riskLevel,
        matches: gemmaResult.result.redFlags?.map((f) => ({ phrase: f })) || ruleResult.matches,
        explanation: gemmaResult.result.explanation,
        advice: gemmaResult.result.advice,
        score: ruleResult.score,
      });
    }
  }

  function startDemo() {
    setDemoMode(true);
    setTranscript("");
    demoLineIndex.current = 0;
    setAnalysisResult(null);

    demoIntervalRef.current = setInterval(() => {
      if (demoLineIndex.current >= DEMO_TRANSCRIPT_LINES.length) {
        clearInterval(demoIntervalRef.current);
        setDemoMode(false);
        return;
      }
      const line = DEMO_TRANSCRIPT_LINES[demoLineIndex.current];
      setTranscript((prev) => (prev ? prev + "\n" + line : line));
      demoLineIndex.current += 1;
    }, 2000);
  }

  function stopDemo() {
    clearInterval(demoIntervalRef.current);
    setDemoMode(false);
  }

  async function handleToggleRecording() {
    if (isRecording || demoMode) {
      if (demoMode) stopDemo();
      else await stopRecording();
    } else {
      // For demo: use simulated transcript. In production, hook up Whisper STT.
      startDemo();
    }
  }

  function analyzeManual() {
    if (!manualInput.trim()) return;
    setTranscript(manualInput.trim());
    runAnalysis(manualInput.trim());
  }

  function clearAll() {
    setTranscript("");
    setManualInput("");
    setAnalysisResult(null);
    demoLineIndex.current = 0;
  }

  const isActive = isRecording || demoMode;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} ref={scrollRef} contentContainerStyle={styles.scrollContent}>

        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.title}>📞 Call Shield</Text>
          {gemmaAvailable && (
            <View style={styles.gemmaBadge}>
              <Text style={styles.gemmaBadgeText}>Gemma 4 ✓</Text>
            </View>
          )}
        </View>
        <Text style={styles.subtitle}>
          Hold near your phone speaker during a suspicious call. ScamUmbrella listens and alerts you instantly.
        </Text>

        {/* Record Button */}
        <TouchableOpacity
          style={[styles.recordButton, isActive && styles.recordButtonActive]}
          onPress={handleToggleRecording}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isActive ? "stop-circle" : "mic-circle"}
            size={64}
            color={isActive ? "#e74c3c" : "#3498db"}
          />
          <Text style={[styles.recordLabel, isActive && styles.recordLabelActive]}>
            {isActive ? "Listening... Tap to Stop" : "Tap to Start Listening"}
          </Text>
          {isActive && <Text style={styles.demoTag}>🔴 LIVE</Text>}
        </TouchableOpacity>

        {recError ? <Text style={styles.errorText}>{recError}</Text> : null}

        {/* Live Transcript */}
        {transcript.length > 0 && (
          <View style={styles.transcriptBox}>
            <Text style={styles.transcriptLabel}>📝 Live Transcript</Text>
            <Text style={styles.transcriptText}>{transcript}</Text>
          </View>
        )}

        {/* Analysis Result */}
        {analysisResult && (
          <AlertBanner
            riskLevel={analysisResult.riskLevel}
            explanation={analysisResult.explanation || analysisResult.advice}
            findings={analysisResult.matches}
          />
        )}

        {isAnalyzing && (
          <Text style={styles.analyzingText}>🤖 Gemma 4 is analyzing...</Text>
        )}

        {/* Manual Transcript Input */}
        <View style={styles.manualSection}>
          <Text style={styles.manualLabel}>Or paste a conversation manually:</Text>
          <TextInput
            style={styles.manualInput}
            multiline
            numberOfLines={4}
            placeholder="Paste call transcript here..."
            placeholderTextColor="#666"
            value={manualInput}
            onChangeText={setManualInput}
          />
          <View style={styles.manualButtons}>
            <TouchableOpacity style={styles.analyzeButton} onPress={analyzeManual}>
              <Text style={styles.analyzeButtonText}>Analyze</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.clearButton} onPress={clearAll}>
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0d0d" },
  scroll: { flex: 1 },
  scrollContent: { padding: 20 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 6 },
  title: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  subtitle: { color: "#aaa", fontSize: 14, lineHeight: 20, marginBottom: 24 },
  gemmaBadge: { backgroundColor: "#1a3a5c", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  gemmaBadgeText: { color: "#3498db", fontSize: 12, fontWeight: "600" },
  recordButton: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1a1a2e",
    borderRadius: 20,
    paddingVertical: 32,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#2a2a4e",
  },
  recordButtonActive: { borderColor: "#e74c3c", backgroundColor: "#2a0a0a" },
  recordLabel: { color: "#aaa", fontSize: 16, marginTop: 10 },
  recordLabelActive: { color: "#e74c3c" },
  demoTag: { marginTop: 6, fontSize: 13, color: "#e74c3c", fontWeight: "bold" },
  errorText: { color: "#e74c3c", textAlign: "center", marginBottom: 10 },
  transcriptBox: {
    backgroundColor: "#111",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#333",
  },
  transcriptLabel: { color: "#888", fontSize: 12, marginBottom: 6 },
  transcriptText: { color: "#ddd", fontSize: 14, lineHeight: 22 },
  analyzingText: { color: "#3498db", textAlign: "center", marginVertical: 8 },
  manualSection: { marginTop: 20 },
  manualLabel: { color: "#888", fontSize: 13, marginBottom: 8 },
  manualInput: {
    backgroundColor: "#1a1a1a",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#333",
    color: "#fff",
    padding: 12,
    fontSize: 14,
    minHeight: 90,
    textAlignVertical: "top",
  },
  manualButtons: { flexDirection: "row", marginTop: 10, gap: 10 },
  analyzeButton: {
    flex: 1,
    backgroundColor: "#1e3a5f",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  analyzeButtonText: { color: "#3498db", fontWeight: "bold" },
  clearButton: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
  },
  clearButtonText: { color: "#888" },
  spacer: { height: 40 },
});
