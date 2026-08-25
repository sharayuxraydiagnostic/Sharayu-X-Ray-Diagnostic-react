# Sharayu X-Ray Diagnostic — Frontend (React)

## Local Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Environment variable (optional for local):**
   `.env.example` ला `.env` म्हणून copy करा. Backend local वर `localhost:8080` वर चालत असेल तर काही बदल लागत नाही.

3. **Run locally:**
   ```bash
   npm run dev
   ```
   Website `http://localhost:5173` वर उघडेल. **Backend सुद्धा आधी चालू असायला हवं** (`localhost:8080`).

## Build for Production
```bash
npm run build
```
यामुळे `dist/` folder तयार होईल — हेच Netlify वर deploy करायचं आहे.

## Deploy on Netlify

1. [netlify.com](https://netlify.com) वर मोफत account बनवा
2. "Add new site" → "Deploy manually" → `dist/` folder drag & drop करा
   - किंवा GitHub repo जोडून auto-deploy सेट करा (build command: `npm run build`, publish directory: `dist`)
3. Netlify site settings मध्ये Environment Variable जोडा:
   - `VITE_API_BASE_URL` = तुमचं backend चं live URL (उदा. `https://api.sharayuxraydiagnostic.com`)
4. Domain जोडा: Netlify → Domain Settings → तुमचं विकत घेतलेलं `.com` डोमेन जोडा, DNS records अपडेट करा (Netlify स्वतः steps दाखवतं)

## Important Notes
- सगळे phone numbers, tagline, business info `src/config.js` मध्ये आहे — इथूनच सगळीकडे बदलता येतं
- Email सध्या **dummy** आहे (`src/config.js` मध्ये `CONTACT_EMAIL`) — actual email मिळाल्यावर बदला, आणि backend च्या `application.properties` मध्येही OTP पाठवायला वापरलेला Gmail बदला
- Service photos सध्या icon-based आहेत (कोड मध्येच बनवलेले) — तुमचे real photos असतील तर `src/assets/` मध्ये टाकून `ServiceCard.jsx` / `Services.jsx` मध्ये `<img>` टाकता येईल
