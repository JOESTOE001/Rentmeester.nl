"use client"

import Image from "next/image"
import { Montserrat } from "next/font/google"
import { useState, useEffect } from "react"
import { ArrowRight, X } from "lucide-react"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700"],
})

const POPUP_KEY = "landeigenaar-popup-dismissed"

const LANDEIGENAAR_URL =
  "https://landeigenaar.nl/?utm_source=bakker-rentmeesters&utm_medium=popup&utm_campaign=landeigenaar_popup"

export function LandeigenaarPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return
    const dismissed = sessionStorage.getItem(POPUP_KEY)
    if (dismissed) return
    const timer = setTimeout(() => setIsVisible(true), 800)
    return () => clearTimeout(timer)
  }, [isMounted])

  const close = () => {
    setIsVisible(false)
    sessionStorage.setItem(POPUP_KEY, "true")
  }

  if (!isVisible) return null

  return (
    <aside
      className="fixed bottom-3 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-sm -translate-x-1/2 overflow-hidden rounded-2xl border border-[#00594C]/15 bg-white shadow-[0_12px_40px_rgba(0,89,76,0.18)] animate-in slide-in-from-bottom-4 fade-in duration-300 sm:bottom-6 sm:left-auto sm:right-6 sm:w-[22rem] sm:translate-x-0"
      role="complementary"
      aria-label="Promotie LandEigenaar.nl"
    >
      <button
        type="button"
        onClick={close}
        className="absolute right-2.5 top-3.5 z-10 rounded-full p-1.5 text-[#00594C]/50 transition-colors hover:bg-[#00594C]/8 hover:text-[#00594C]"
        aria-label="Sluiten"
      >
        <X className="h-4 w-4" strokeWidth={2.25} />
      </button>

      <a
        href={LANDEIGENAAR_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group block outline-none transition hover:bg-[#f4f8f6]/60 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EFB036]"
        aria-label="Ga naar LandEigenaar.nl – al het aanbod agrarische grond"
      >
        <div className="flex gap-3.5 p-4 pr-10 sm:gap-4 sm:p-5 sm:pr-11">
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-black bg-white sm:h-16 sm:w-16">
            <Image
              src="/images/landeigenaar-icon.png"
              alt=""
              width={128}
              height={128}
              className="h-full w-full object-contain p-1.5"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p
              className={`${montserrat.className} text-[13px] font-bold leading-none tracking-tight`}
              aria-hidden
            >
              <span className="text-[#00594C]">Land</span>
              <span className="text-[#EFB036]">Eigenaar</span>
              <span className="text-[#00594C]">.nl</span>
            </p>
            <p className="mt-1 font-serif text-base leading-snug font-semibold text-[#0f2a24] sm:text-[1.05rem]">
              Al het aanbod agrarische grond
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#0f2a24]/70">
              Alle percelen, één platform🌱
            </p>
          </div>
        </div>

        <div className="border-t border-[#00594C]/10 bg-[#f4f8f6] px-4 py-3 sm:px-5">
          <span className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#00594C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition group-hover:bg-[#004a42]">
            Bekijk het aanbod
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </a>
    </aside>
  )
}
