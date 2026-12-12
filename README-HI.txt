SOCIAL BRAIN PRO AI — NETLIFY VERSION

Is package mein Netlify Function backend bana hua hai. API key HTML mein nahi rakhi jaati.

AAPKO SIRF YE 2 KAAM KHUD KARNE HONGE (aapke Netlify/OpenAI account ki permission ke bina main login ya secret key set nahi kar sakta):

1) OpenAI API key banayein: https://platform.openai.com/api-keys
   ChatGPT subscription aur API billing alag hote hain; API use ke liye billing/credits zaroori ho sakte hain.

2) Netlify par deploy:
   - Is ZIP ko computer par extract karein.
   - Node.js 20 ya newer install karein: https://nodejs.org/
   - Is folder mein Terminal/Command Prompt kholein.
   - Run: npm install
   - Run: npx netlify login
   - Run: npx netlify link   (apni existing Netlify site select karein)
   - Run: npx netlify env:set OPENAI_API_KEY "apni_api_key_yahan"
   - Run: npx netlify deploy --prod

Deploy hone ke baad apni existing Netlify site URL refresh karein. Ask AI, Topic Finder, Hook Studio, Script Writer aur Video Director ab AI backend ko call karenge.

OPTIONAL MODEL:
   npx netlify env:set OPENAI_MODEL "gpt-4.1-mini"

SECURITY:
- API key ko index.html ya kisi public file mein kabhi paste na karein.
- Agar key kabhi public ho gayi ho to use revoke karke nayi key banayein.

TROUBLESHOOTING:
- 503: Netlify Environment variables mein OPENAI_API_KEY set nahi hui.
- 401: API key invalid/revoked hai.
- 502: OpenAI API billing/credits, model access ya function logs check karein.
