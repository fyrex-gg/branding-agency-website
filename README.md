# Exacta - Branding Agency Website

A modern, responsive website for a branding agency built with HTML, CSS, and JavaScript.

## 🎯 Quick Start

1. **Read This First:** [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md)
2. **Implementation Guide:** [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)
3. **What Was Improved:** [IMPROVEMENTS_SUMMARY.md](IMPROVEMENTS_SUMMARY.md)

## ⚠️ Before You Launch

**CRITICAL ACTIONS REQUIRED:**

1. Create favicon files (use https://realfavicongenerator.net/)
2. Update all contact information (search for "REPLACE_" in files)
3. Set up contact form (sign up at https://web3forms.com)
4. Update social media links
5. Get legal pages reviewed by a lawyer

**See [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) for complete checklist.**

## 📁 Project Structure

```
branding-agency-website/
├── index.html              # Main homepage
├── privacy-policy.html     # Privacy policy page (GDPR compliant)
├── terms-of-service.html   # Terms of service page
├── css/
│   ├── style.css          # Main stylesheet
│   ├── carousel.css       # 3D carousel styles (modular)
│   └── fonts.css          # Self-hosted font definitions
├── js/
│   ├── script.js          # Main JavaScript file
│   └── carousel.js        # 3D carousel functionality (modular)
├── fonts/
│   └── inter/             # Self-hosted Inter font family (Woff2)
├── images/
│   ├── exacta-logo.png    # Company logo
│   └── 1.png - 14.png     # Optimized portfolio images
├── LAUNCH_CHECKLIST.md    # Pre-launch checklist
├── IMPLEMENTATION_GUIDE.md # Detailed setup guide
├── IMPROVEMENTS_SUMMARY.md # What was improved
└── README.md              # This file
```

## ✨ Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark/Light theme toggle with improved contrast
- ✅ Working contact form (requires API key setup)
- ✅ 3D portfolio carousel with keyboard & touch navigation
- ✅ Accessibility features (WCAG compliant, skip-to-content)
- ✅ SEO optimized (Open Graph, Twitter Cards, Schema.org)
- ✅ Image lazy loading with optimized portfolio images
- ✅ Form validation with visual required field indicators
- ✅ Smooth animations with error handling
- ✅ GDPR-compliant legal pages (Privacy Policy, Terms of Service)
- ✅ Self-hosted fonts for improved performance
- ✅ Modular CSS/JS architecture

## 🛠️ Technologies Used

- HTML5 (semantic, accessible)
- CSS3 (with CSS Variables, modular architecture)
- JavaScript (ES6+, modular with error handling)
- Self-hosted fonts (Inter family in Woff2 format)
- Web3Forms API (for contact form)

## 🚀 Deployment

### Option 1: Netlify (Recommended)
1. Push code to GitHub
2. Connect repository to Netlify
3. Deploy automatically

### Option 2: Traditional Hosting
1. Upload all files via FTP
2. Point domain to hosting
3. Enable SSL certificate

### Option 3: GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in settings
3. Access via username.github.io/repo-name

## 📝 Configuration

### Contact Form Setup

1. Sign up at https://web3forms.com
2. Get your Access Key
3. Open `js/script.js`
4. Find line 226
5. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your key

```javascript
const web3formsKey = 'your-actual-key-here';
```

### Google Analytics (Optional)

Add before `</head>` in all HTML files:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔍 SEO Checklist

- [x] Meta tags (title, description, keywords)
- [x] Open Graph tags (Facebook sharing)
- [x] Twitter Card tags
- [x] Structured data (Schema.org JSON-LD)
- [x] Canonical URLs
- [x] Alt text on images
- [x] Semantic HTML
- [ ] Google Search Console verification (you need to do this)
- [ ] Sitemap submission (you need to do this)

## ♿ Accessibility Features

- Skip-to-content link
- Keyboard navigation support
- ARIA labels and roles
- Screen reader friendly
- Focus indicators
- Sufficient color contrast
- Form error messages

## 🔒 Security Features

- Honeypot spam protection
- Form validation
- External links security (noopener noreferrer)
- Error handling
- XSS prevention

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

**Note:** Uses modern CSS features. May need fallbacks for IE11.

## ✅ Recent Improvements (January 2025)

### Performance Optimization
- ✅ **Self-hosted fonts:** Migrated from Google Fonts to locally hosted Inter (Woff2) - faster load times
- ✅ **Image optimization:** All 14 portfolio images optimized for web
- ✅ **Modular code:** Carousel styles and scripts separated into dedicated files for better caching

### User Experience
- ✅ **Improved carousel:** Simplified navigation with keyboard arrows (← →) and touch gestures
- ✅ **Form clarity:** Required fields marked with asterisks (*)
- ✅ **Better contrast:** Improved text color contrast in dark mode

### Accessibility & Legal
- ✅ **WCAG compliance:** Skip-to-content links added to all pages
- ✅ **GDPR compliance:** Comprehensive privacy policy with user rights, data retention, security
- ✅ **Enhanced terms:** Detailed terms of service with IP rights, limitations, dispute resolution
- ✅ **Keyboard navigation:** Full keyboard support for 3D carousel

### Code Quality
- ✅ **Error handling:** Try-catch blocks for testimonials and interactive elements
- ✅ **CSS cleanup:** Removed duplicate carousel styles
- ✅ **Better organization:** Separated concerns with dedicated CSS/JS files

See [IMPROVEMENTS_SUMMARY.md](IMPROVEMENTS_SUMMARY.md) for full details.

## 📈 Performance

Current optimizations:
- ✅ Self-hosted fonts (Woff2 format) - no external dependencies
- ✅ Optimized portfolio images (all 14 images compressed)
- ✅ Lazy loading images
- ✅ Modular CSS/JS for better caching
- ✅ Minimal JavaScript with error handling
- ✅ Optimized animations
- ✅ Mobile-first approach

**Expected Page Speed score:** 90+ (Production ready)

## 🔄 Maintenance

### Regular Tasks
- [ ] Update content monthly
- [ ] Check broken links quarterly
- [ ] Review analytics monthly
- [ ] Update legal pages annually
- [ ] Renew domain/hosting before expiry

### Updates Required
- Contact information in 3 places
- Social media links in 3 places
- Structured data in index.html
- Meta tags for your domain

## 📞 Support

**For implementation questions:** See [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)

**For legal questions:** Consult with a lawyer (templates provided are not legal advice)

**For hosting issues:** Contact your hosting provider

## 📚 Additional Resources

- **Favicon Generator:** https://realfavicongenerator.net/
- **Image Compression:** https://tinypng.com/
- **SEO Checker:** https://www.seoptimer.com/
- **Accessibility Test:** https://wave.webaim.org/
- **Page Speed Test:** https://pagespeed.web.dev/
- **Web3Forms Docs:** https://docs.web3forms.com/

## 🎨 Customization

### Change Colors

Edit CSS variables in `css/style.css` (lines 8-50):

```css
:root {
    --primary-color: hsl(0 0% 9%);
    --bg-color: hsl(0 0% 100%);
    /* ... more variables ... */
}
```

### Change Fonts

Currently using self-hosted Inter fonts (optimal performance). To use different fonts:

**Option 1: Self-hosted (Recommended)**
1. Download font files (Woff2 format)
2. Place in `fonts/` directory
3. Update `css/fonts.css` with @font-face declarations

**Option 2: Google Fonts**
1. Add Google Fonts link in HTML files:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```
2. Update in CSS:
```css
body {
    font-family: 'YourFont', sans-serif;
}
```

## 📄 License

This is a custom website for Exacta branding agency.

## 🙏 Credits

- Fonts: Inter font family (self-hosted, Woff2 format)
- Icons: Inline SVG
- Form API: Web3Forms
- Design: Modern minimalist with glassmorphism
- Performance: Optimized for production deployment

---

## ⚡ TL;DR - Get Started Now

1. Open [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md)
2. Complete all items marked 🔴 CRITICAL
3. Set up contact form at https://web3forms.com
4. Test everything locally
5. Deploy to hosting
6. Submit to Google Search Console

**Questions?** Read the [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)

**Good luck! 🚀**
