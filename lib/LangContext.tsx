'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

type Lang = 'tr' | 'en'
interface LangContextType {
  lang: Lang
  toggle: () => void
  t: (tr: string, en: string) => string
}

const LangContext = createContext<LangContextType>({
  lang: 'tr',
  toggle: () => {},
  t: (tr) => tr,
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('tr')
  const toggle = () => setLang(l => l === 'tr' ? 'en' : 'tr')
  const t = (tr: string, en: string) => lang === 'tr' ? tr : en
  return (
    <LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
