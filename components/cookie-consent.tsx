"use client"

import { useEffect, useState } from "react"

const COOKIE_CONSENT_KEY = "cookie-consent"
const COOKIE_CONSENT_EXPIRY_DAYS = 365

type CookieConsentData = {
  analytics: boolean
  timestamp: string
  expiry: string
}

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
    cookieConsent?: {
      getConsent: () => CookieConsentData | null
      reset: () => void
      showBanner: () => void
    }
  }
}

function getCookieConsent(): CookieConsentData | null {
  try {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY)
    if (!stored) return null
    const consent = JSON.parse(stored) as CookieConsentData
    if (consent.expiry && new Date(consent.expiry) > new Date()) {
      return consent
    }
  } catch {
    // ignore invalid storage
  }
  return null
}

function saveCookieConsent(analytics: boolean) {
  const expiryDate = new Date()
  expiryDate.setDate(expiryDate.getDate() + COOKIE_CONSENT_EXPIRY_DAYS)

  const consent: CookieConsentData = {
    analytics,
    timestamp: new Date().toISOString(),
    expiry: expiryDate.toISOString(),
  }

  localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent))
}

function initializeGtag() {
  window.dataLayer = window.dataLayer || []
  if (!window.gtag) {
    // GTM verwacht Arguments-object, niet een rest-array
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments)
    }
  }
}

function applyGoogleConsent(analyticsGranted: boolean) {
  initializeGtag()
  const granted = analyticsGranted ? "granted" : "denied"
  window.gtag("consent", "update", {
    ad_storage: granted,
    ad_user_data: granted,
    ad_personalization: granted,
    analytics_storage: granted,
    functionality_storage: granted,
    personalization_storage: granted,
  })
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [show, setShow] = useState(false)

  useEffect(() => {
    initializeGtag()

    const consent = getCookieConsent()
    if (consent) {
      applyGoogleConsent(Boolean(consent.analytics))
    } else {
      setVisible(true)
      requestAnimationFrame(() => setShow(true))
    }

    window.cookieConsent = {
      getConsent: getCookieConsent,
      reset: () => {
        localStorage.removeItem(COOKIE_CONSENT_KEY)
        setVisible(true)
        requestAnimationFrame(() => setShow(true))
      },
      showBanner: () => {
        setVisible(true)
        requestAnimationFrame(() => setShow(true))
      },
    }
  }, [])

  const hideBanner = () => {
    setShow(false)
    window.setTimeout(() => setVisible(false), 300)
  }

  const handleAcceptAll = () => {
    saveCookieConsent(true)
    applyGoogleConsent(true)
    hideBanner()
  }

  const handleAcceptNecessary = () => {
    saveCookieConsent(false)
    applyGoogleConsent(false)
    hideBanner()
  }

  if (!visible) return null

  return (
    <div
      id="cookie-consent-banner"
      className={[
        "fixed bottom-0 left-0 right-0 z-[10000] max-w-full bg-white px-4 py-4 shadow-[0_-2px_10px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-in-out sm:px-8 sm:py-6",
        show ? "translate-y-0" : "translate-y-full",
      ].join(" ")}
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center sm:gap-8">
        <div className="min-w-0 flex-1">
          <h3
            id="cookie-consent-title"
            className="mb-2 font-serif text-lg font-semibold text-primary"
          >
            Cookie-instellingen
          </h3>
          <p
            id="cookie-consent-description"
            className="m-0 text-sm leading-relaxed text-foreground sm:text-[0.95rem]"
          >
            Wij gebruiken cookies om onze website te verbeteren en te analyseren
            hoe bezoekers onze site gebruiken. U kunt zelf kiezen welke cookies
            u accepteert.{" "}
            <a
              href="/cookies"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:text-accent"
            >
              Meer informatie
            </a>
          </p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <button
            type="button"
            id="cookie-accept-all"
            onClick={handleAcceptAll}
            className="w-full whitespace-nowrap rounded-md bg-primary px-6 py-3 text-[0.95rem] font-semibold text-primary-foreground transition hover:-translate-y-px hover:bg-primary/90 hover:shadow-md sm:w-auto"
          >
            Alle cookies accepteren
          </button>
          <button
            type="button"
            id="cookie-accept-necessary"
            onClick={handleAcceptNecessary}
            className="w-full whitespace-nowrap rounded-md border-2 border-primary bg-transparent px-6 py-3 text-[0.95rem] font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground sm:w-auto"
          >
            Alleen noodzakelijke
          </button>
        </div>
      </div>
    </div>
  )
}
