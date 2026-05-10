import { useState, useRef, useCallback } from "react";
import { Audio } from "expo-av";

/**
 * Hook for managing microphone recording in Call Shield.
 * Handles permissions, start/stop, and exposes recording state.
 */
export function useAudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [hasPermission, setHasPermission] = useState(null);
  const [error, setError] = useState(null);
  const recordingRef = useRef(null);

  const requestPermission = useCallback(async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      const granted = status === "granted";
      setHasPermission(granted);
      return granted;
    } catch (e) {
      setError("Could not request microphone permission.");
      return false;
    }
  }, []);

  const startRecording = useCallback(async () => {
    try {
      setError(null);

      if (!hasPermission) {
        const granted = await requestPermission();
        if (!granted) {
          setError("Microphone permission denied. Please enable it in Settings.");
          return false;
        }
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      recordingRef.current = recording;
      setIsRecording(true);
      return true;
    } catch (e) {
      setError("Failed to start recording: " + e.message);
      return false;
    }
  }, [hasPermission, requestPermission]);

  const stopRecording = useCallback(async () => {
    try {
      if (!recordingRef.current) return null;

      await recordingRef.current.stopAndUnloadAsync();
      const uri = recordingRef.current.getURI();
      recordingRef.current = null;
      setIsRecording(false);

      await Audio.setAudioModeAsync({ allowsRecordingIOS: false });
      return uri;
    } catch (e) {
      setError("Failed to stop recording: " + e.message);
      setIsRecording(false);
      return null;
    }
  }, []);

  return {
    isRecording,
    hasPermission,
    error,
    startRecording,
    stopRecording,
    requestPermission,
  };
}
