# MoJo Store — Free Android Apps by Mohit Joshi

एक free, SEO-ready website जहाँ आप अपने **legal (open-source / free-permitted) Android apps** upload/download कर सकते हैं — APKPure/APKMirror की तरह, लेकिन सिर्फ उन apps की जिनकी distribution की permission है।

---

## 📁 साइट का ढांचा

```
reaves-download-site/
├── index.html          → Home (app grid + search + categories)
├── about.html          → "About us" page
├── privacy.html        → Privacy policy
├── contact.html        → Contact page
├── css/style.css       → Design (dark, mobile-friendly)
├── js/app.js           → Search, category filter + visit/download counters
├── data/apps.json      → ⭐ यहीं अपने apps की लिस्ट भरो
├── detail/             → हर app का अपना page (auto-generated)
│   └── template.html   → detail page का खाका
├── generate_pages.py   → detail pages + sitemap + robots बनाता है
├── sitemap.xml         → Google के लिए
└── robots.txt
```

## ⭐ नया app जोड़ने का तरीका

1. **`data/apps.json`** खोलो।
2. `Example App` entry को हटाकर अपना असली app डालो (JSON format नीचे दिया है)।
3. **Domain बदलो** — `"domain"` में अपना असली URL डालो (जैसे `https://tumhara-naam.github.io`).
4. टर्मिनल में चलाओ:
   ```bash
   python3 generate_pages.py
   ```
5. बस! सारे detail pages, sitemap aur robots खुद बन जाएँगे।

### `data/apps.json` का app format
```json
{
  "slug": "app-ka-url-naam",
  "name": "App Ka Naam",
  "developer": "Tumhara Naam",
  "category": "Tools",
  "version": "1.0.0",
  "size": "8 MB",
  "android": "7.0+",
  "package": "com.tumhara.app",
  "updated": "2026-01-01",
  "icon": "seed-text-icon",
  "download": "https://.../latest.apk",  // ⭐ legal download link
  "description": "App kya karta hai.",
  "features": ["Feature 1", "Feature 2"]
}
```

---

## 🌍 Free host karna (GitHub Pages)

1. GitHub par naya repo banao: `username.github.io`.
2. Saari website files repo mein push karo.
3. GitHub Pages on karo (Settings → Pages → main branch).
4. Website banegi: `https://username.github.io/`
5. `data/apps.json` mein domain update karke `generate_pages.py` chaalao, phir dobara push karo.

## 🔍 Google search mein aana

- **Sitemap** ho gayi hai — Google Search Console mein apni website verify karke sitemap submit karo.
- Good SEO ke liye: real apps, real descriptions, aur updates chahiye. Google mein aana **time + content** lagta hai.

## 📊 Counters

- **Visits**: [hits.sh](https://hits.sh) — free, no signup. Increment on page view via SVG badge.
- **Downloads (per-app & total)**: [abacus.jasoncameron.dev](https://abacus.jasoncameron.dev) — free, JSON read + increment.

---

## ⚠️ Legal rule (zaroor padho)

Ye site **sirf un apps ke liye** hai jinme developer ne **public/open-source download permission** di hai (jaise GitHub Releases, official free stores).

- ❌ **Cracked / Premium-unlocked / Modded / adult** apps — मत upload karo. Ye copyrighted hain aur unhone distribute permit nahi di hoti. Ye download-sites ko takleef mein daal sakta hai aur Google unhe index bhi nahi karta.
- ✅ Apne **khud ke legal apps** (jo main tumhare liye Kotlin/Compose mein bana sakta hoon) — bilkul safe hain.
