"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/** Records the microphone into memory so the learner can compare with the model. Nothing is uploaded or stored. */
export function useRecorder() {
  const [state, setState] = useState<"idle" | "asking" | "recording" | "error">("idle");
  const [url, setUrl] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const live = useRef(true);

  useEffect(() => {
    live.current = true;
    return () => {
      live.current = false;
      if (recorder.current?.state === "recording") recorder.current.stop();
    };
  }, []);
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url]);

  const start = useCallback(async () => {
    setState("asking");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const release = () => stream.getTracks().forEach((t) => t.stop());
      // The learner may have left the lesson while the permission prompt was open.
      if (!live.current) return release();
      const rec = new MediaRecorder(stream);
      const parts: Blob[] = [];
      rec.ondataavailable = (e) => parts.push(e.data);
      rec.onstop = () => {
        release();
        if (!live.current) return;
        setUrl(URL.createObjectURL(new Blob(parts, { type: rec.mimeType })));
        setState("idle");
      };
      recorder.current = rec;
      setUrl(null);
      rec.start();
      setState("recording");
    } catch {
      if (live.current) setState("error");
    }
  }, []);
  const stop = useCallback(() => recorder.current?.stop(), []);
  const clear = useCallback(() => setUrl(null), []);
  return { state, url, start, stop, clear };
}
