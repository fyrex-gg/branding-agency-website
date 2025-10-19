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
├── privacy-policy.html     # Privacy policy page
├── terms-of-service.html   # Terms of service page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── script.js          # Main JavaScript file
├── images/
│   ├── exacta-logo.png    # Company logo
│   └── 1.png - 14.png     # Portfolio images
├── LAUNCH_CHECKLIST.md    # Pre-launch checklist
├── IMPLEMENTATION_GUIDE.md # Detailed setup guide
├── IMPROVEMENTS_SUMMARY.md # What was improved
└── README.md              # This file
```

## ✨ Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark/Light theme toggle
- ✅ Working contact form (requires API key setup)
- ✅ 3D portfolio carousel
- ✅ Accessibility features (WCAG compliant)
- ✅ SEO optimized (Open Graph, Twitter Cards, Schema.org)
- ✅ Image lazy loading
- ✅ Form validation
- ✅ Smooth animations
- ✅ Legal pages (Privacy Policy, Terms of Service)

## 🛠️ Technologies Used

- HTML5
- CSS3 (with CSS Variables)
- JavaScript (ES6+)
- Google Fonts (Inter)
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

## 🐛 Known Issues

1. **Portfolio Section:** Currently shows partner catalogs instead of your actual work
2. **3D Carousel:** Mouse-only interaction (not keyboard accessible)
3. **Legal Pages:** Template only - requires professional review

See [IMPROVEMENTS_SUMMARY.md](IMPROVEMENTS_SUMMARY.md) for details.

## 📈 Performance

Current setup includes:
- Lazy loading images
- Font preloading
- Minimal JavaScript
- Optimized animations
- Mobile-first approach

**Expected Page Speed score:** 90+ (after image optimization)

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

Replace Google Fonts link in HTML files:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```

Update in CSS:
```css
body {
    font-family: 'YourFont', sans-serif;
}
```

## 📄 License

This is a custom website for Exacta branding agency.

## 🙏 Credits

- Fonts: Google Fonts (Inter)
- Icons: Inline SVG
- Form API: Web3Forms
- Design: Modern minimalist with glassmorphism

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
