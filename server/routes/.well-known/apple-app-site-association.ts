/**
 * Universal Links (iOS) — https://docs.flutter.dev/cookbook/navigation/set-up-universal-links
 * Servi sur https://casanayo.com/.well-known/apple-app-site-association
 * Team ID 869X37PW2M · Bundle ID com.casa.casa.casa
 */
export default defineEventHandler((event) => {
  setHeader(event, 'Content-Type', 'application/json')
  setHeader(event, 'Cache-Control', 'public, max-age=300')
  return {
    applinks: {
      apps: [],
      details: [
        {
          appID: '869X37PW2M.com.casa.casa.casa',
          paths: ['/open/*', '/open/*/*'],
          appIDs: ['869X37PW2M.com.casa.casa.casa'],
          components: [{ '/': '/open/*' }, { '/': '/open/*/*' }],
        },
      ],
    },
  }
})
