import { defineConfig, loadEnv } from 'vite'
import { createInstagramFeed, instagramMiddleware } from './server/instagram.js'

function serveCampaign(req, _res, next) {
  req.url = req.url.replace(/^\/uk-ppc\/?(?=\?|$)/, '/uk-ppc/index.html')
  next()
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'INSTAGRAM_')
  const middleware = instagramMiddleware(createInstagramFeed({
    token: env.INSTAGRAM_ACCESS_TOKEN,
    accountId: env.INSTAGRAM_ACCOUNT_ID,
  }))
  return {
    plugins: [{
      name: 'pro-besten-uk-campaign',
      configureServer(server) { server.middlewares.use(serveCampaign) },
      configurePreviewServer(server) { server.middlewares.use(serveCampaign) },
    }, {
      name: 'pro-besten-instagram-feed',
      configureServer(server) { server.middlewares.use(middleware) },
      configurePreviewServer(server) { server.middlewares.use(middleware) },
    }],
  }
})
