# Instagram Reels feed

The Travel Moments carousel reads /api/instagram-reels. The dev and preview servers provide that endpoint automatically. For static-only hosting, the photo gallery and Instagram link remain available. Live Reels require the server endpoint.

Connect the Pro Besten professional Instagram account through Meta's Instagram Login product. Give the app instagram_business_basic access and put the account ID and an authorized Instagram user access token in frontend/.env.local using .env.example as the template. Keep the token server-side. Restart Vite after changing these values. Rotate the token before it expires.

The server caches recent Reels for five minutes and the open page rechecks every five minutes while visible.

Meta documentation: https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/
