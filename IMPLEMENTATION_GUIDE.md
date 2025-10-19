# Exacta Website - Implementation Guide

This guide will help you complete the setup of your branding agency website.

## 🚨 CRITICAL: Required Actions Before Launch

### 1. Update Contact Information

**Files to update:**
- `index.html` (contact section)
- `privacy-policy.html` (footer and contact section)
- `terms-of-service.html` (footer and contact section)

**Search and replace:**
- `info@exacta.bg` → Your real email
- `+359 888 123 456` → Your real phone number
- `бул. Витоша 123, София 1000, България` → Your real address

### 2. Update Structured Data (SEO)

**File:** `index.html` (lines 42-71)

Replace the following placeholders:
```json
"streetAddress": "REPLACE_WITH_YOUR_STREET",
"postalCode": "REPLACE_WITH_POSTAL_CODE",
"telephone": "REPLACE_WITH_YOUR_PHONE",
"email": "REPLACE_WITH_YOUR_EMAIL",
"sameAs": [
  "REPLACE_WITH_YOUR_FACEBOOK",
  "REPLACE_WITH_YOUR_INSTAGRAM",
  "REPLACE_WITH_YOUR_LINKEDIN"
]
```

### 3. Update Social Media Links

**Files:** `index.html`, `privacy-policy.html`, `terms-of-service.html`

Replace all instances of:
- `https://facebook.com/REPLACE_WITH_YOUR_PAGE`
- `https://instagram.com/REPLACE_WITH_YOUR_USERNAME`
- `https://twitter.com/REPLACE_WITH_YOUR_USERNAME`
- `https://linkedin.com/company/REPLACE_WITH_YOUR_COMPANY`

### 4. Configure Contact Form Backend

**File:** `js/script.js` (line 226)

**Option 1: Web3Forms (Recommended - Free)**
1. Sign up at https://web3forms.com
2. Get your Access Key
3. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your key

**Option 2: FormSpree (Alternative)**
1. Sign up at https://formspree.io
2. Create a form and get your form ID
3. Uncomment lines 271-292 in `script.js`
4. Replace `YOUR_FORMSPREE_ID` with your form ID
5. Comment out or remove the Web3Forms code (lines 223-269)

**Option 3: Custom Backend**
- Use the template code in lines 294-318 of `script.js`
- Implement your own API endpoint at `/api/contact`

### 5. Add Favicon Files

Create and add the following favicon files to the `images/` folder:
- `favicon-32x32.png` (32x32 pixels)
- `favicon-16x16.png` (16x16 pixels)
- `apple-touch-icon.png` (180x180 pixels)

**Online favicon generators:**
- https://realfavicongenerator.net/
- https://favicon.io/

Also create `site.webmanifest` in the root folder:
```json
{
  "name": "Exacta",
  "short_name": "Exacta",
  "icons": [
    {
      "src": "/images/android-chrome-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/images/android-chrome-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "theme_color": "#171717",
  "background_color": "#ffffff",
  "display": "standalone"
}
```

### 6. Update Meta Tags

**File:** `index.html`

Update the following with your actual domain:
- Line 15: `<meta property="og:url" content="https://exacta.com/">`
- Line 18: `<meta property="og:image" content="https://exacta.com/images/exacta-logo.png">`
- Line 23: `<meta name="twitter:url" content="https://exacta.com/">`
- Line 26: `<meta name="twitter:image" content="https://exacta.com/images/exacta-logo.png">`
- Line 29: `<link rel="canonical" href="https://exacta.com/">`

### 7. Replace Portfolio Content

**Current:** The portfolio section shows partner catalogs (external links)

**Action Required:**
1. Decide if you want to keep partner catalogs OR showcase your actual work
2. If showing your work:
   - Take screenshots or photos of your projects
   - Add project images to the `images/` folder
   - Update the portfolio carousel with your projects
   - Add descriptions of each project

**Suggested structure for real portfolio:**
```html
<div class="carousel-3d-item" style="--item-index: 0;">
    <img src="images/portfolio/project-1.png" alt="Brand Identity for Client X" loading="lazy" width="200" height="300">
    <div class="portfolio-info">
        <h3>Client Name</h3>
        <p>Brief description of what you did</p>
    </div>
</div>
```

### 8. Update Legal Pages

**Files:** `privacy-policy.html`, `terms-of-service.html`

⚠️ **IMPORTANT:** These are template pages only!

**Action Required:**
1. Consult with a lawyer to create proper legal documents
2. Update with your company's specific policies
3. Ensure GDPR compliance if serving EU customers
4. Add your actual business registration details

## 📊 Optional: Add Analytics

### Google Analytics 4

Add before `</head>` in all HTML files:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

Replace `GA_MEASUREMENT_ID` with your Google Analytics ID.

### Privacy-Friendly Alternative: Plausible

Add before `</head>`:
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

## 🎨 Image Optimization

### Compress Images
Use tools to compress your images:
- **TinyPNG:** https://tinypng.com/
- **Squoosh:** https://squoosh.app/
- **ImageOptim (Mac):** https://imageoptim.com/

### Convert to WebP
For better performance, create WebP versions:

```html
<picture>
  <source srcset="images/photo.webp" type="image/webp">
  <img src="images/photo.jpg" alt="Description" loading="lazy" width="200" height="300">
</picture>
```

## 🔒 Security Headers

Add to your `.htaccess` file (Apache) or server configuration:

```apache
# Security Headers
Header set X-Frame-Options "SAMEORIGIN"
Header set X-Content-Type-Options "nosniff"
Header set X-XSS-Protection "1; mode=block"
Header set Referrer-Policy "strict-origin-when-cross-origin"

# Content Security Policy
Header set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://api.web3forms.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://api.web3forms.com;"
```

## 🚀 Performance Optimization

### Enable Gzip Compression

Add to `.htaccess`:
```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

### Browser Caching

```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

## 📱 Testing Checklist

Before launching, test:

- [ ] All contact information is updated
- [ ] Contact form works and you receive emails
- [ ] All social media links work
- [ ] Favicon appears in browser tab
- [ ] Mobile responsiveness (test on real devices)
- [ ] All images load properly
- [ ] Dark/light theme toggle works
- [ ] Navigation menu works on mobile
- [ ] All internal links work
- [ ] Legal pages are accessible
- [ ] Form validation works correctly
- [ ] Check spelling and grammar (Bulgarian text)

### Testing Tools

- **Mobile Testing:** https://www.browserstack.com/
- **Page Speed:** https://pagespeed.web.dev/
- **SEO Check:** https://www.seoptimer.com/
- **Accessibility:** https://wave.webaim.org/
- **Broken Links:** https://www.deadlinkchecker.com/

## 🌐 Deployment

### Hosting Options

**Recommended hosts:**
- **Netlify:** Free tier, automatic HTTPS, easy deployment
- **Vercel:** Free tier, great performance
- **GitHub Pages:** Free for public repos
- **Traditional:** HostGator, Bluehost, SiteGround

### Domain Setup

1. Purchase domain (Namecheap, Google Domains, etc.)
2. Point DNS to your hosting provider
3. Enable HTTPS/SSL (usually free with Let's Encrypt)
4. Update all URLs in meta tags with your real domain

## 📞 Support & Resources

- **Web3Forms Docs:** https://docs.web3forms.com/
- **Google Analytics Setup:** https://support.google.com/analytics/
- **GDPR Compliance:** https://gdpr.eu/
- **Bulgarian Law (GDPR):** https://www.cpdp.bg/

## 🔄 Future Enhancements

Consider adding:
- Blog section for content marketing
- Case study pages with detailed project breakdowns
- Client testimonials with photos
- Team member profiles
- Pricing calculator
- Live chat widget (Tawk.to, Crisp)
- Newsletter signup
- Language switcher (EN/BG)
- Cookie consent banner
- Progressive Web App (PWA) features

---

**Questions or Issues?**
Review the code comments in the files for additional guidance.

Good luck with your branding agency website! 🚀
