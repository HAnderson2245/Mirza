# Adams Accountants — Multi-Page Website

**Professional, modern website mockup for Adams Accountants, Birmingham.**  
Built with HTML5, CSS3, and Vanilla JavaScript. No frameworks, no dependencies except Google Fonts and Font Awesome CDN.

---

## ✅ Completed Features

### Homepage (index.html)
- **3 distinct homepage layout variations** selectable via a fixed bottom switcher bar:
  - **V1: Classic Professional** — Full-screen hero with finance imagery, floating quick-contact card, stats bar, layered sections
  - **V2: Modern Split** — Split-screen hero, progress bars, dark stat boxes, numbered services grid
  - **V3: Bold Dark Accent** — Dark/geometric hero, feature list panel, stats integrated into hero, card-image industries grid
- Smooth scroll-triggered fade-in animations (IntersectionObserver)
- Animated counter numbers
- Sticky navbar with transparent → frosted glass scroll effect
- Mobile hamburger menu with overlay
- Full hero → trust → about → services → why choose us → industries → testimonials → CTA → contact → footer flow

### About Us (about.html)
- Professional page header with breadcrumb
- Origin story with branded image
- Core values (4 cards)
- Team profiles for MZ Baig & MI Baig with qualifications
- Credentials/certifications section (ICAP, BA Hons, B.Com, HMRC)
- Milestone timeline (2001–2024)
- Animated stat counters
- CTA + full footer

### Services (services.html)
- 12 full service cards with included features listed:
  - Bookkeeping, Self-Assessment, Limited Company Accounts
  - VAT Returns, Payroll, CIS, Sole Trader Accounts
  - Company Formation, Landlord Accounts, Business Advisory
  - Tax Planning, Management Accounts
- 4-step process section (Free Consultation → Quote → Work → Support)
- CTA section + full footer

### Industries (industries.html)
- 9 industry cards with photo backgrounds:
  - Retail, Restaurants, Construction, Property, Automotive, IT, Healthcare, Fashion, Education
- Sector expertise benefits section
- Client testimonials per sector
- CTA + full footer

### Contact (contact.html)
- Green-branded info card with all contact details:
  - Tel: 0121 772 6555 | Mobile: 07739 345997
  - Email: adamsaccountants786@hotmail.co.uk
  - Address: Adams House, 274 Green Lane, Small Heath, Birmingham B9 5DL
  - Website: adamsaccountants.co.uk
- Opening hours table
- Contact form with validation animation
- Location imagery with transport directions (car, bus, train)
- Why contact us section

### FAQs (faq.html)
- Category sidebar with 8 FAQ groups:
  - General, Tax Returns, VAT, Payroll, Limited Companies, CIS, Fees & Pricing, Switching Accountants
- 30+ individual Q&A accordion items
- Live search filtering across all questions
- Quick contact card in sidebar
- Still Have Questions section with 3 CTA cards

---

## 📂 File Structure

```
index.html              # Homepage with 3 variations
about.html              # About Us page
services.html           # Full services list
industries.html         # Industries/Clients page
contact.html            # Contact Us page
faq.html                # FAQs page
css/
  style.css             # Global styles, variables, layout, navbar, footer
  variations.css        # V1/V2/V3 homepage-specific styles
  pages.css             # Interior page-specific styles
js/
  main.js               # All JS: navbar, animations, counters, accordion, forms
```

---

## 🎨 Brand Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--green-dark` | `#1a5c35` | Dark green headings, hover states |
| `--green-primary` | `#1e7a45` | Primary brand colour |
| `--green-mid` | `#2d9b6b` | Gradients, accents |
| `--green-light` | `#5cbf6a` | Highlights on dark backgrounds |
| `--green-pale` | `#e8f5ee` | Card backgrounds, pills |
| `--charcoal` | `#1a1a2e` | Primary dark headings |

---

## 🔗 Navigation Map

| Page | Path | Description |
|------|------|-------------|
| Home (V1/V2/V3) | `/index.html` | 3 homepage variations |
| About Us | `/about.html` | Firm history, team, credentials |
| Services | `/services.html` | Full 12-service listing |
| Industries | `/industries.html` | 9 sector pages |
| Contact | `/contact.html` | Form + map + hours |
| FAQs | `/faq.html` | 30+ questions, searchable |

---

## 📞 Business Information

- **Telephone:** 0121 772 6555  
- **Mobile:** 07739 345997  
- **Email:** adamsaccountants786@hotmail.co.uk  
- **Address:** Adams House, 274 Green Lane, Small Heath, Birmingham B9 5DL  
- **Website:** adamsaccountants.co.uk  
- **Principals:** MZ Baig & MI Baig (BA Hons Economics, B.Com, ICAP)  
- **Established:** 2001  

---

## 🚀 Recommended Next Steps

1. **Connect contact form** to a real backend (EmailJS, Formspree, or custom server endpoint)
2. **Add Google Maps embed** to the contact page for real map functionality
3. **SEO optimisation**: Add Schema.org LocalBusiness markup, meta OG tags
4. **Blog/Articles section**: Add news/tax tips articles to drive organic traffic
5. **Cookie consent banner** for GDPR compliance
6. **Google Analytics / Tag Manager** integration
7. **WhatsApp click-to-chat button** for quick mobile enquiries
8. **Live chat widget** integration (Tawk.to, Crisp, etc.)
9. **Client testimonials system** with ability to add/manage reviews
10. **Custom domain deployment** via the Publish tab

---

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+ (full grid layouts)
- **Tablet:** 768px–1024px (2-column grids)
- **Mobile:** <768px (single column, hamburger menu)

---

*Built for Adams Accountants | adamsaccountants.co.uk | Est. 2001*
