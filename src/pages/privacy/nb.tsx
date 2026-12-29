export const nb = {
  title: 'Personvern',
  draft: 'Utkast',
  expand: 'Vis alt',
  collapse: 'Skjul alt',
  intro: (
    <>
      <p>
        Du kan søke og se trailere uten konto. Logg inn med The Movie Database (TMDb) for å
        bruke Min liste og få personlige anbefalinger.
      </p>
      <p>
        MovieWatcht sender søk til TMDb, henter vurderinger fra OMDb og viser trailere fra
        YouTube.
      </p>
    </>
  ),
  contact: (
    <>
      <strong>Kontakt utvikleren</strong>
      <p>
        Jeg heter Daniel Djupvik og er ansvarlig for hvordan MovieWatcht behandler
        personopplysningene dine. Du kan be meg om innsyn, retting eller sletting.
      </p>
      <a href='mailto:sockets.might-9b@icloud.com'>Skriv til meg ↗</a>
    </>
  ),
  sections: [
    {
      id: 'search',
      title: 'Søk og strømmetjenester',
      content: (
        <>
          <p>
            I fanen Søk kan MovieWatcht sende søket ditt til TMDb mens du skriver. TMDb får
            også vite hvilket språk appen bruker. Søket kan inneholde et årstall og vise om du
            søker etter filmer, serier eller personer. Søker du i Min liste, henter appen
            listen fra TMDb og finner treffene på enheten din.
          </p>
          <p>
            Under <strong>Nylige søk</strong> ser du opptil 15 treff du har åpnet. Selve
            søkeordene lagres ikke i listen. Når et treff har ligget i listen i 180 dager,
            fjerner MovieWatcht det neste gang du bruker appen. Du kan fjerne ett treff om
            gangen eller velge <strong>Tøm → Tøm alle</strong> for å tømme listen på denne
            enheten.
          </p>
          <p>
            MovieWatcht henter bilder og informasjon om filmer og serier fra TMDb. For å vise
            hva du kan strømme, også på Hjem, kan appen sende TMDb regionen din og ID-ene til
            strømmetjenestene du har valgt. Med automatisk regionvalg bruker appen regionen
            som er angitt på enheten. Du trenger verken å dele posisjonen din eller å logge
            inn hos strømmetjenestene.
          </p>
          <p>
            For å hente flere vurderinger og informasjon om utmerkelser sender MovieWatcht
            filmens eller seriens IMDb-ID til <a href='https://www.omdbapi.com/'>OMDb</a>. For
            enkeltepisoder kan appen også sende sesong- og episodenummer. Slike forespørsler
            kan vise hvilke filmer og serier du er interessert i. Tjenestene du kobler deg
            til, får også IP-adressen din.
          </p>
        </>
      ),
    },
    {
      id: 'account',
      title: 'Innlogging og Min liste',
      content: (
        <>
          <p>
            Du logger inn på nettsiden til TMDb. MovieWatcht får ikke tilgang til passordet
            ditt. For å holde deg innlogget lagrer appen konto-ID og tilgangsnøkler i
            nøkkelringen på enheten. TMDb gir også appen tilgang til brukernavn, navn,
            profilbilde, språk og land.
          </p>
          <p>
            MovieWatcht henter Min liste og anbefalingene dine fra TMDb. Når du endrer listen,
            sender appen en ID for filmen eller serien til TMDb og oppgir om du legger den til
            eller fjerner den.
          </p>
          <p>
            Logg ut før du sletter MovieWatcht. Å slette appen avslutter ikke økten hos TMDb.
            Når du logger ut, fjerner appen innloggingsopplysningene fra enheten og ber TMDb
            avslutte økten. Hvis TMDb ikke kan bekrefte dette, kan økten fortsatt være gyldig.
            Du kan også fortsatt være logget inn hos TMDb i nettleseren.
          </p>
          <p>
            Kontoen din og Min liste blir værende hos TMDb.{' '}
            <a href='https://www.themoviedb.org/settings/profile'>
              Administrer profilen din hos TMDb
            </a>{' '}
            ·{' '}
            <a href='https://www.themoviedb.org/privacy-policy'>
              Personvernerklæringen til TMDb
            </a>
          </p>
        </>
      ),
    },
    {
      id: 'play',
      title: 'Trailere og lenker',
      content: (
        <>
          <p>
            Når du trykker på en trailer, laster MovieWatcht inn en spiller via YouTubes
            API-tjenester. YouTube mottar videoens ID, IP-adressen din og opplysninger om
            appen og enheten. Spilleren kan lagre og lese informasjonskapsler og andre data på
            enheten. YouTube kan vise reklame og registrere avspillinger.
          </p>
          <p>
            <a href='https://www.youtube.com/t/terms?hl=no'>Bruksvilkårene for YouTube</a> ·{' '}
            <a href='https://policies.google.com/privacy?hl=no'>Googles personvernregler</a>
          </p>
          <p>
            Noen lenker åpnes i MovieWatcht, andre i nettleseren din eller i en annen app.
            Nettstedet får IP-adressen din og kan lagre informasjonskapsler eller andre data.
            Der gjelder nettstedets egne personvernregler.
          </p>
        </>
      ),
    },
    {
      id: 'storage',
      title: 'Lagring og sletting',
      content: (
        <>
          <p>
            MovieWatcht lagrer innstillingene for region, strømmetjenester, plakater og
            spoilere på enheten til du endrer dem eller sletter appen. Sikkerhetskopier av
            enheten kan inneholde disse innstillingene og treffene under{' '}
            <strong>Nylige søk</strong>. MovieWatcht synkroniserer dem ikke mellom enhetene
            dine.
          </p>
          <p>
            Velg <strong>Profil → Lagring → Tøm hurtigbuffer</strong> for å frigjøre plass. Da
            slettes nedlastede bilder og lagrede sider, blant annet midlertidig informasjon om
            episoder og strømmetilbud. Du beholder innstillingene dine, nylige søk og Min
            liste. Data fra nettleseren og YouTube-spilleren slettes ikke.
          </p>
          <p>
            Appen kan bruke lagrede sider i opptil 7 dager og midlertidige opplysninger om
            titlene i Min liste i opptil 14 dager. Omtrent hver 180. dag tømmes hurtigbufferen
            for bilder. Appen rydder opp når du bruker den, så gamle filer kan bli liggende
            lenger hvis du ikke åpner den.
          </p>
        </>
      ),
    },
    {
      id: 'mail',
      title: 'E-post og feilrapporter',
      content: (
        <>
          <p>
            Under <strong>Hjelp og tilbakemelding</strong> kan du skrive en e-post til meg.
            Når du melder fra om en feil, kan du ta med appversjon, byggnummer, hvor du fikk
            appen fra, enhetstype og systemversjon. Du kan redigere utkastet i e-postappen.
            Jeg får bare det du velger å sende.
          </p>
          <p>
            Jeg bruker e-postadressen din og det du skriver til å svare deg og undersøke
            saken.
          </p>
          <p>
            Jeg har ikke lagt inn reklame eller analyseverktøy i MovieWatcht. Avhengig av
            innstillingene dine kan <a href='https://support.apple.com/no-no/108971'>Apple</a>{' '}
            dele bruksstatistikk og krasjrapporter med meg, slik at jeg kan finne og rette
            feil.
          </p>
          <p>På denne nettsiden bruker jeg Google Analytics og Vercel Web Analytics for å se hvor mange som besøker siden.</p>
        </>
      ),
    },
    {
      id: 'rights',
      title: 'Rettighetene dine',
      content: (
        <>
          <p>
            Du kan be om innsyn i opplysningene jeg har om deg, eller be meg rette eller
            slette dem. Skriv til{' '}
            <a href='mailto:sockets.might-9b@icloud.com'>sockets.might-9b@icloud.com</a>.
          </p>
          <p>
            I noen tilfeller kan du også protestere mot behandlingen, be om at den begrenses
            eller få opplysningene i et format som gjør det enkelt å overføre dem til en annen
            tjeneste. Hvis behandlingen bygger på samtykke, kan du når som helst trekke det
            tilbake. Du kan klage til{' '}
            <a href='https://www.datatilsynet.no/om-datatilsynet/kontakt-oss/klage-til-datatilsynet'>
              Datatilsynet
            </a>{' '}
            eller til personvernmyndigheten der du bor.
          </p>
        </>
      ),
    },
  ],
} as const;
