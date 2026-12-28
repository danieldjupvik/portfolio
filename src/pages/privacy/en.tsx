export const en = {
  title: 'Privacy',
  draft: 'Draft',
  expand: 'Expand all',
  collapse: 'Collapse all',
  intro: (
    <>
      <p>
        You can search and watch trailers without an account. Sign in with The Movie Database
        (TMDb) to use your Watchlist and get personalized recommendations.
      </p>
      <p>
        MovieWatcht sends searches to TMDb, gets ratings from OMDb and plays trailers through
        YouTube.
      </p>
    </>
  ),
  contact: (
    <>
      <strong>Contact the developer</strong>
      <p>
        I’m Daniel Djupvik, the developer responsible for how MovieWatcht handles your
        personal data. Contact me to request access, corrections or deletion.
      </p>
      <a href='mailto:sockets.might-9b@icloud.com'>Email me ↗</a>
    </>
  ),
  sections: [
    {
      id: 'search',
      title: 'Search and streaming',
      content: (
        <>
          <p>
            In the Search tab, MovieWatcht can send your query to TMDb as you type. The app
            also sends its language setting and may include a year and whether you’re looking
            for movies, TV shows or people. Searching within your Watchlist works differently.
            MovieWatcht loads your list from TMDb and filters it on your device.
          </p>
          <p>
            <strong>Recent Searches</strong> shows up to 15 results you’ve opened. The words
            you type aren’t saved in that list. Once an entry is 180 days old, MovieWatcht
            removes it the next time you use the app. You can remove one result or tap{' '}
            <strong>Clear → Clear All</strong> to empty the list on this device.
          </p>
          <p>
            MovieWatcht gets images and information about titles from TMDb. To show what’s
            available, including on Home, it may send your region and the IDs of streaming
            services you’ve selected to TMDb. If you choose <strong>Automatic</strong>,
            MovieWatcht uses the region set on your device. You don’t need to share your
            location or sign in to a streaming service.
          </p>
          <p>
            For additional ratings and awards, MovieWatcht sends the title’s IMDb identifier
            to <a href='https://www.omdbapi.com/'>OMDb</a>. For episodes, it can also send the
            season and episode numbers. These requests can reveal which titles you’re
            interested in. The services you connect to also receive your IP address.
          </p>
        </>
      ),
    },
    {
      id: 'account',
      title: 'Sign-in and Watchlist',
      content: (
        <>
          <p>
            You sign in on TMDb’s website. MovieWatcht never sees your password. It stores
            your account ID and access tokens in the device’s Keychain to keep you signed in.
            TMDb also provides your username, name, profile picture, language and country.
          </p>
          <p>
            MovieWatcht asks TMDb for your Watchlist and recommendations. When you add or
            remove a title, the app sends the title ID and your choice to TMDb.
          </p>
          <p>
            Sign out before deleting MovieWatcht. Deleting the app alone doesn’t end your TMDb
            session. When you sign out, the app removes the saved credentials from this device
            and asks TMDb to end the session. If TMDb can’t confirm this, the session may
            remain valid. You may also still be signed in to TMDb in your browser.
          </p>
          <p>
            Your Watchlist and account stay on TMDb.{' '}
            <a href='https://www.themoviedb.org/settings/profile'>Manage your TMDb profile</a>{' '}
            · <a href='https://www.themoviedb.org/privacy-policy'>TMDb privacy policy</a>
          </p>
        </>
      ),
    },
    {
      id: 'play',
      title: 'Trailers and links',
      content: (
        <>
          <p>
            When you tap a trailer, MovieWatcht loads an embedded player using YouTube API
            Services. YouTube receives the video ID, your IP address and information about the
            app and device. The player may store or read cookies and other data on your
            device. YouTube may show ads and measure playback.
          </p>
          <p>
            <a href='https://www.youtube.com/t/terms'>YouTube Terms of Service</a> ·{' '}
            <a href='https://policies.google.com/privacy'>Google Privacy Policy</a>
          </p>
          <p>
            Some links open inside MovieWatcht. Others open in your browser or another app.
            The site you visit receives your IP address and may store cookies or other data.
            Its privacy policy applies there.
          </p>
        </>
      ),
    },
    {
      id: 'storage',
      title: 'Storage and deletion',
      content: (
        <>
          <p>
            MovieWatcht saves your region, streaming service choices, poster and spoiler
            settings on this device until you change them or delete the app. These settings
            and the results listed under <strong>Recent Searches</strong> may be included in
            device backups. MovieWatcht doesn’t sync them between devices.
          </p>
          <p>
            To free up space, go to <strong>Profile → Storage → Clear Cache</strong>. This
            clears downloaded artwork and saved pages, including temporary episode and
            streaming details. It leaves your settings, Recent Searches and Watchlist alone.
            It doesn’t clear browser or YouTube player data.
          </p>
          <p>
            MovieWatcht reuses saved catalog pages for up to 7 days and temporary Watchlist
            details for up to 14 days. It clears the artwork cache about every 180 days.
            Cleanup runs when you use the app, so older files can remain on your device while
            the app is closed.
          </p>
        </>
      ),
    },
    {
      id: 'mail',
      title: 'Email and diagnostics',
      content: (
        <>
          <p>
            Under <strong>Help &amp; Feedback</strong>, you can write me an email. When
            reporting a problem, you can include the app version, build number, where you got
            the app, device type and system version. You can edit the draft in your email app.
            Nothing is sent to me until you send it.
          </p>
          <p>I use your email address and message to reply and look into the issue.</p>
          <p>
            I don’t add advertising or analytics tools to MovieWatcht. Depending on your
            settings, <a href='https://support.apple.com/en-us/108971'>Apple</a> may share
            usage statistics and crash reports with me to help me find and fix problems.
          </p>
          <p>I use Google Analytics and Vercel Web Analytics to measure visits to this website.</p>
        </>
      ),
    },
    {
      id: 'rights',
      title: 'Your rights',
      content: (
        <>
          <p>
            Email <a href='mailto:sockets.might-9b@icloud.com'>sockets.might-9b@icloud.com</a>{' '}
            to ask what information I hold about you or request a correction or deletion.
            Depending on the circumstances, you can also object, ask me to limit how I use
            your information or request a portable copy. Where I rely on consent, you can
            withdraw it at any time. You can complain to{' '}
            <a href='https://www.datatilsynet.no/om-datatilsynet/kontakt-oss/klage-til-datatilsynet'>
              Datatilsynet
            </a>{' '}
            in Norway or your local data protection authority.
          </p>
        </>
      ),
    },
  ],
} as const;
