"use client";
import { Component, useEffect } from "react";
import { ErrorScreen } from "@/components/ErrorScreen";
import { downloadJson } from "./download";
import { rawState } from "./store";

/** The learner can still save their progress to a file when a page is broken. */
export function DemoError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  const raw = rawState();
  return <ErrorScreen onRetry={retry}>{raw && <button type="button" className="btn-ghost" onClick={() => downloadJson(raw, "ert-du-lieu-goc")}>Tải dữ liệu về máy</button>}</ErrorScreen>;
}

/** For the single-file build, which has no error.tsx. */
export class ErrorCatcher extends Component<{ children: React.ReactNode }, { error: unknown }> {
  state = { error: null as unknown };
  static getDerivedStateFromError(error: unknown) {
    return { error };
  }
  render() {
    return this.state.error ? <DemoError error={this.state.error} retry={() => this.setState({ error: null })} /> : this.props.children;
  }
}
