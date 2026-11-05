import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Cookiebeleid | Bakker Rentmeesters",
  description:
    "Cookiebeleid van Bakker Rentmeesters: welke cookies we gebruiken, waarom, en hoe u uw keuze beheert.",
}

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-24 pb-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-foreground">
            Cookiebeleid Bakker Rentmeesters
          </h1>
          <p className="mt-4 text-sm italic text-muted-foreground">
            Laatst bijgewerkt: 5 november 2026
          </p>

          <div className="mt-10 space-y-4 text-foreground leading-relaxed">
            <h2 className="font-serif text-xl font-semibold text-foreground">
              1. Algemeen
            </h2>
            <p>
              Dit cookiebeleid heeft betrekking op de website rentmeester.nl van
              Bakker Rentmeesters B.V., gevestigd te Almkerk en ingeschreven in
              de Kamer van Koophandel.
            </p>
            <p>
              Wij vinden het belangrijk dat u weet welke cookies wij inzetten en
              voor welke doeleinden we dit doen. Hieronder leest u meer over de
              soorten cookies die we onderscheiden, wie ze plaatsen, de redenen
              waarom ze worden gebruikt en hoe lang de cookies worden opgeslagen.
            </p>

            <h2 className="mt-10 font-serif text-xl font-semibold text-foreground">
              2. Wat zijn cookies?
            </h2>
            <p>
              Cookies zijn kleine informatiebestandjes die op uw device (zoals uw
              computer, tablet of telefoon) kunnen worden geplaatst wanneer u
              webpagina&apos;s bezoekt, zoals rentmeester.nl. De belangrijkste
              functie van cookies is om beperkt data op te slaan van bezoekers.
              Als wij het in dit cookiebeleid hebben over cookies verstaan wij
              daaronder ook vergelijkbare technieken zoals web-beacons en device
              fingerprinting.
            </p>

            <h2 className="mt-10 font-serif text-xl font-semibold text-foreground">
              3. Waarom en welke cookies gebruiken wij?
            </h2>
            <p>
              Cookies helpen ons de website veilig, snel en optimaal beschikbaar
              te houden. Met sommige cookies die we gebruiken worden ook
              persoonsgegevens verzameld. In onze{" "}
              <a
                href="/privacy-verklaring"
                className="text-primary underline underline-offset-4 hover:text-primary/90"
              >
                Privacyverklaring
              </a>{" "}
              hebben we beschreven op welke wijze we omgaan met deze
              persoonsgegevens.
            </p>
            <p>
              In ons cookiebeleid maken wij onderscheid tussen functionele,
              analytische en advertentiecookies. Per categorie geven we hieronder
              aan welk soort cookies waar onder valt en met welke reden deze op
              uw device(s) worden geplaatst.
            </p>

            <h2 className="mt-10 font-serif text-xl font-semibold text-foreground">
              4. Functionele cookies
            </h2>
            <p>
              Deze cookies zijn nodig voor het goed laten functioneren van de
              website. Functionele cookies zijn bijvoorbeeld:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Cookies die te maken hebben met de gebruikersfunctionaliteit van
                de website, zoals bij het contactformulier
              </li>
              <li>
                Cookies waarmee we uw cookiekeuze opslaan, zodat we u niet
                steeds opnieuw om toestemming hoeven te vragen
              </li>
              <li>
                Cookies waarmee we ongewenst verkeer kunnen herkennen en
                blokkeren
              </li>
            </ul>
            <p>
              Voor functionele cookies is geen toestemming vereist omdat ze
              noodzakelijk zijn voor de werking van de website.
            </p>

            <h2 className="mt-10 font-serif text-xl font-semibold text-foreground">
              5. Analytische cookies
            </h2>
            <p>
              Deze cookies geven ons informatie over de kwaliteit en
              effectiviteit van onze website. Wij gebruiken onder andere Google
              Analytics 4 (via Google Tag Manager) om te meten hoeveel bezoekers
              er komen, welke pagina&apos;s het meest worden bekeken en hoe de
              site presteert. Van deze informatie maken we statistieken die ons
              helpen de website te verbeteren.
            </p>
            <p>
              Analytische cookies plaatsen we alleen nadat u via de cookiebanner
              heeft gekozen voor &quot;Alle cookies accepteren&quot;.
            </p>

            <h2 className="mt-10 font-serif text-xl font-semibold text-foreground">
              6. Advertentiecookies
            </h2>
            <p>
              Via Google Tag Manager en Google Ads kunnen advertentiecookies
              worden geplaatst om de effectiviteit van onze campagnes te meten
              (conversiemeting). Ook deze cookies plaatsen we alleen na
              toestemming via de cookiebanner.
            </p>

            <h2 className="mt-10 font-serif text-xl font-semibold text-foreground">
              7. Hoelang worden cookies opgeslagen?
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Functionele cookies: meestal voor de duur van uw sessie of
                maximaal 1 jaar
              </li>
              <li>
                Uw cookiekeuze (localStorage): 365 dagen
              </li>
              <li>
                Analytische en advertentiecookies: meestal maximaal 2 jaar,
                afhankelijk van de betreffende dienst
              </li>
            </ul>

            <h2 className="mt-10 font-serif text-xl font-semibold text-foreground">
              8. Moet ik toestemming geven?
            </h2>
            <p>
              Functionele cookies plaatsen we direct. Voor analytische en
              advertentiecookies vragen wij eerst uw toestemming via de
              cookiebanner. Kiest u voor &quot;Alleen noodzakelijke&quot;, dan
              plaatsen we geen analytische of advertentiecookies.
            </p>

            <h2 className="mt-10 font-serif text-xl font-semibold text-foreground">
              9. Hoe kunt u cookies beheren?
            </h2>
            <p>
              U kunt cookies altijd uitschakelen via uw browserinstellingen. Ook
              kunt u via uw browser al geplaatste cookies verwijderen. Wilt u uw
              keuze op deze website opnieuw maken, dan kunt u in de
              browserconsole{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-sm">
                localStorage.removeItem(&apos;cookie-consent&apos;)
              </code>{" "}
              uitvoeren en de pagina vernieuwen; de cookiebanner verschijnt
              opnieuw.
            </p>
            <p>
              Let erop dat u de instellingen apart voor élke gebruikte browser
              en élk device dat u gebruikt moet aanpassen.
            </p>

            <h2 className="mt-10 font-serif text-xl font-semibold text-foreground">
              10. Tot slot
            </h2>
            <p>
              Wij zullen dit cookiebeleid af en toe moeten aanpassen, bijvoorbeeld
              omdat er nieuwe functionaliteiten bij komen of omdat wet- en
              regelgeving verandert. U kunt deze pagina raadplegen voor de meest
              actuele versie.
            </p>
            <p>
              Mocht u nog vragen of opmerkingen hebben, neem dan contact op via{" "}
              <a
                href="mailto:info@rentmeester.nl"
                className="text-primary underline underline-offset-4 hover:text-primary/90"
              >
                info@rentmeester.nl
              </a>
              .
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
