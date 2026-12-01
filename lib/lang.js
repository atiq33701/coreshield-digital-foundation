"use client";
import { createContext, useContext, useEffect, useState } from "react";

const LangCtx = createContext({ lang: "en", setLang: () => {}, t: (o) => (o && o.en) || "" });

export function LangProvider({ children }) {
  const [lang, setLangState] = useState("en");
  useEffect(() => {
    const saved = typeof window !== "undefined" && localStorage.getItem("cs-lang");
    if (saved === "ar" || saved === "en") setLangState(saved);
  }, []);
  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem("cs-lang", l); } catch {}
  };
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const t = (o) => (o == null ? "" : typeof o === "string" ? o : o[lang] ?? o.en ?? "");
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>;
}
export const useLang = () => useContext(LangCtx);
export const num = (lang, n) =>
  lang === "ar" ? Number(n).toLocaleString("ar-EG") : Number(n).toLocaleString("en-US");
