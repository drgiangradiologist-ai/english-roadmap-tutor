"use client";
import { useCallback, useEffect, useState } from "react";

/** While on, globals.css hides the menus and banners (everything marked data-chrome). Always off again when the component goes away. */
export function useFocusMode() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const html = document.documentElement;
    if (on) html.dataset.focus = "on";
    else delete html.dataset.focus;
    return () => void delete html.dataset.focus;
  }, [on]);
  return [on, useCallback(() => setOn((x) => !x), [])] as const;
}
