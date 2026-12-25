# My Daily Fuel — iPhone-installable PWA

A warm cream, sage and earthy-brown calorie tracker starter app.

## Included
- 1,650 kcal daily target (editable)
- Food diary with photos, meals, calorie and macro entries
- Daily calories eaten and remaining
- Protein, carbohydrate and fat totals
- Weight log, history and simple trend chart
- Local browser storage and JSON export
- PWA manifest, service worker and iPhone home-screen metadata
- Optional AI photo-estimation backend (`/api/analyze-food`)

## Important about automatic photo recognition
The PWA front end is ready to call `/api/analyze-food`. The included `server.js` implements that endpoint using the OpenAI API. To enable it, deploy the project over HTTPS with Node.js, install dependencies, and set a server-side `OPENAI_API_KEY`. Do not put the API key in browser code. AI calorie estimates are approximate and should be reviewed before saving.

## Run locally
1. Install Node.js 18 or later.
2. In this folder run `npm install`.
3. Set `OPENAI_API_KEY` in your server environment.
4. Run `npm start`.
5. Open `http://localhost:3000`.

For iPhone installation, deploy to a public HTTPS host first. Open the deployed URL in Safari → Share → Add to Home Screen → Add. PWA installation requires HTTPS (localhost is an exception for local development).

## Data and privacy
Food logs and weight entries are stored in localStorage on the device/browser. They are not synced between devices. Export a JSON backup from Settings. Photo data is sent to your own backend only when AI recognition is enabled; the backend forwards the image to the AI provider for analysis. Add a privacy policy before public use.
