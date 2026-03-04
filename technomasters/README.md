# Technomasters Limited — Company Website

Official website for **Technomasters Limited**, a registered supply and procurement company in Kenya.

## 🌐 Live Site
https://yourusername.github.io/technomasters-website

---

## 📁 Project Structure

```
technomasters/
├── index.html              ← Homepage
├── css/
│   └── style.css           ← All shared styles
├── js/
│   └── components.js       ← Shared nav & footer (auto-rendered)
└── pages/
    ├── about.html          ← About Us
    ├── services.html       ← Services / What We Supply
    ├── tenders.html        ← Tenders & Capability Statement
    ├── compliance.html     ← Compliance & Certifications
    ├── portfolio.html      ← Portfolio & Past Clients
    └── contact.html        ← Contact Us + RFQ Form
```

---

## ✏️ How to Customize

### 1. Company Details
Search and replace across all files:
- `+254 700 000 000` → your real phone number
- `+254 722 000 000` → your second phone number
- `info@technomastersltd.co.ke` → your real email
- `Industrial Area, Off Lusaka Road` → your real address
- `PVT/2014/XXXXX` → your real company registration number
- `P051XXXXXXX` → your real KRA PIN
- `VAT/XXXXXXXXX` → your real VAT number

### 2. Contact Form (Receive Emails)
1. Sign up free at [formspree.io](https://formspree.io)
2. Create a new form — you'll get a Form ID like `xyzabcde`
3. In `pages/contact.html`, replace `YOUR_FORM_ID` with your actual ID:
   ```html
   <form action="https://formspree.io/f/xyzabcde" method="POST">
   ```

### 3. Google Maps Embed
1. Go to [maps.google.com](https://maps.google.com)
2. Search your business address
3. Click **Share** → **Embed a map** → Copy the `<iframe>` code
4. In `pages/contact.html`, replace the `.map-ph` div with your iframe

### 4. Compliance Documents
In `pages/compliance.html`, each document card has a **View Document** button.
To link a real document:
- Upload your PDF to the repo (e.g. `docs/tcc.pdf`)
- Change the button to: `<a href="../docs/tcc.pdf" target="_blank" class="doc-link">View Document →</a>`

### 5. Capability Statement PDF
In `pages/tenders.html`, replace the download button link:
```html
<a href="../docs/capability-statement.pdf" class="btn-green" download>Download PDF →</a>
```

### 6. Company Name / Logo
- The logo is text-based. To add an image logo, replace the `.logo-icon` div in `js/components.js` with an `<img>` tag.
- Update `Technomasters` / `Limited` text in `components.js` → `renderNav()` and `renderFooter()`

---

## 🚀 Deployment (GitHub Pages — Free)

1. Push this folder to a GitHub repository
2. Go to **Settings** → **Pages**
3. Set source to **main branch / root**
4. Your site will be live at `https://yourusername.github.io/repo-name`

### Custom Domain (e.g. technomastersltd.co.ke)
1. Buy your domain from a Kenyan registrar (Truehost, Sasahost, WoHost)
2. In GitHub Pages settings → enter your custom domain
3. At your registrar, add a **CNAME record**: `www` → `yourusername.github.io`

---

## 🛠️ Tech Stack
- Pure HTML5, CSS3, Vanilla JavaScript
- No frameworks, no build tools required
- Google Fonts: Playfair Display + Outfit
- Nav and footer rendered via `js/components.js` (no duplication)

---

## 📞 Contact
**Technomasters Limited**
info@technomastersltd.co.ke | +254 700 000 000
