"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/* Minimal typings for the Web Speech API (not in lib.dom for all TS versions). */
interface SpeechRecognitionResultLike {
  0: { transcript: string; confidence: number };
  isFinal: boolean;
}
interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

/**
 * Browser speech-to-text. Audio is never uploaded to *our* server, so there is no raw audio
 * to store. Note: some browsers (e.g. Chrome) send the audio to their own recognition service.
 */
export function useSpeechRecognition(lang: "en-US" | "en-GB") {
  const [supported, setSupported] = useState(false);
  /** False until feature detection has run on the client. */
  const [ready, setReady] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [confidence, setConfidence] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [micDenied, setMicDenied] = useState(false);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- feature detection must run on the client
    setSupported(!!(w.SpeechRecognition ?? w.webkitSpeechRecognition));
    setReady(true);
  }, []);

  /** Turns the microphone off and forgets the attempt; nothing may call back into a component that is gone. */
  const discard = useCallback(() => {
    const rec = recRef.current;
    if (!rec) return;
    recRef.current = null;
    rec.onresult = rec.onerror = rec.onend = null;
    rec.abort();
  }, []);
  useEffect(() => discard, [discard]);

  const start = useCallback(() => {
    const w = window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) return;
    discard();
    const rec = new Ctor();
    rec.lang = lang;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.continuous = false;
    setTranscript("");
    setConfidence(null);
    setError(null);
    rec.onresult = (e) => {
      let text = "";
      let conf: number | null = null;
      for (let i = 0; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
        if (e.results[i].isFinal) conf = e.results[i][0].confidence;
      }
      setTranscript(text.trim());
      if (conf !== null) setConfidence(conf);
    };
    rec.onerror = (e) => {
      const denied = e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "audio-capture";
      if (denied) setMicDenied(true);
      setError(denied ? "Không dùng được micro (chưa cấp quyền hoặc không có micro)." : `Lỗi nhận diện: ${e.error}`);
    };
    rec.onend = () => {
      recRef.current = null;
      setListening(false);
    };
    recRef.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      discard();
      setError("Không bật được micro. Hãy thử lại.");
    }
  }, [lang, discard]);

  const stop = useCallback(() => recRef.current?.stop(), []);

  return { ready, supported, micDenied, listening, transcript, setTranscript, confidence, error, start, stop };
}
