import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const FEATURES = [
  {
    icon: "mic-circle",
    color: "#3498db",
    title: "Call Shield",
    description: "Listen to suspicious calls in real time. ScamUmbrella detects scam phrases and alerts you instantly.",
    screen: "CallShield",
  },
  {
    icon: "link",
    color: "#9b59b6",
    title: "Link Shield",
    description: "Paste any suspicious URL before you open it. Detects fake websites, typosquatting, and phishing links.",
    screen: "LinkShield",
  },
];

const TIPS = [
  "Microsoft, Windows, and Apple never call you unsolicited.",
  "No legitimate company asks for gift card payments.",
  "Never give remote access to an unsolicited caller.",
  "Check URLs carefully — one wrong character can be a scam.",
  "When in doubt, hang up and call the official number.",
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>

      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.umbrella}>☂️</Text>
        <Text style={styles.appName}>ScamUmbrella</Text>
        <Text style={styles.tagline}>Your shield against phone & online scams</Text>
        <View style={styles.poweredBy}>
          <Text style={styles.poweredByText}>Powered by </Text>
          <Text style={styles.gemmaText}>Gemma 4</Text>
          <Text style={styles.poweredByText}> · Runs offline</Text>
        </View>
      </View>

      {/* Feature Cards */}
      <Text style={styles.sectionTitle}>Protection Tools</Text>
      {FEATURES.map((f) => (
        <TouchableOpacity
          key={f.screen}
          style={styles.featureCard}
          onPress={() => navigation.navigate(f.screen)}
          activeOpacity={0.75}
        >
          <View style={[styles.featureIcon, { backgroundColor: f.color + "22" }]}>
            <Ionicons name={f.icon} size={32} color={f.color} />
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>{f.title}</Text>
            <Text style={styles.featureDesc}>{f.description}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#444" />
        </TouchableOpacity>
      ))}

      {/* Story */}
      <View style={styles.storyBox}>
        <Text style={styles.storyTitle}>💡 Why ScamUmbrella?</Text>
        <Text style={styles.storyText}>
          A retired father was cheated by a fake IOCL petrol pump dealership website — one character different from the real one. He lost his life savings in installments.{"\n\n"}
          Older and less tech-savvy people are the #1 target of scammers. ScamUmbrella gives them protection that works even without internet.
        </Text>
      </View>

      {/* Safety Tips */}
      <Text style={styles.sectionTitle}>Quick Safety Tips</Text>
      {TIPS.map((tip, i) => (
        <View key={i} style={styles.tipRow}>
          <Text style={styles.tipBullet}>•</Text>
          <Text style={styles.tipText}>{tip}</Text>
        </View>
      ))}

      {/* Report */}
      <TouchableOpacity
        style={styles.reportRow}
        onPress={() => Linking.openURL("https://cybercrime.gov.in/")}
      >
        <Ionicons name="flag-outline" size={18} color="#e74c3c" style={{ marginRight: 8 }} />
        <Text style={styles.reportText}>Report a Cyber Crime → cybercrime.gov.in</Text>
      </TouchableOpacity>

      <View style={styles.spacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0d0d" },
  scrollContent: { padding: 20 },
  hero: { alignItems: "center", paddingVertical: 32 },
  umbrella: { fontSize: 56 },
  appName: { fontSize: 32, fontWeight: "bold", color: "#fff", marginTop: 8 },
  tagline: { color: "#aaa", fontSize: 15, marginTop: 6, textAlign: "center" },
  poweredBy: { flexDirection: "row", marginTop: 10 },
  poweredByText: { color: "#555", fontSize: 12 },
  gemmaText: { color: "#3498db", fontSize: 12, fontWeight: "bold" },
  sectionTitle: { color: "#666", fontSize: 13, fontWeight: "600", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12, marginTop: 8 },
  featureCard: {
    backgroundColor: "#111",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#1e1e1e",
  },
  featureIcon: { borderRadius: 12, padding: 10, marginRight: 14 },
  featureText: { flex: 1 },
  featureTitle: { color: "#fff", fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  featureDesc: { color: "#888", fontSize: 13, lineHeight: 18 },
  storyBox: {
    backgroundColor: "#111",
    borderRadius: 14,
    padding: 16,
    marginVertical: 20,
    borderLeftWidth: 3,
    borderLeftColor: "#f39c12",
  },
  storyTitle: { color: "#f39c12", fontWeight: "bold", fontSize: 15, marginBottom: 8 },
  storyText: { color: "#aaa", fontSize: 14, lineHeight: 22 },
  tipRow: { flexDirection: "row", marginBottom: 8, paddingHorizontal: 4 },
  tipBullet: { color: "#3498db", fontSize: 16, marginRight: 8 },
  tipText: { color: "#888", fontSize: 14, flex: 1, lineHeight: 20 },
  reportRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#1a1a1a",
  },
  reportText: { color: "#e74c3c", fontSize: 14 },
  spacer: { height: 40 },
});
