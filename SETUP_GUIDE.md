# 🚀 COMPLETE WIX VELO SETUP GUIDE
## Oakton Foot & Ankle Center - Production Deployment

---

## 📋 TABLE OF CONTENTS

1. [Pre-requisites](#pre-requisites)
2. [Database Setup](#database-setup)
3. [File Structure](#file-structure)
4. [Code Implementation](#code-implementation)
5. [SEO Configuration](#seo-configuration)
6. [Analytics Setup](#analytics-setup)
7. [Integrations](#integrations)
8. [Testing](#testing)
9. [Launch Checklist](#launch-checklist)
10. [Performance Optimization](#performance-optimization)

---

## 1. PRE-REQUISITES

### Wix Account Setup
- ✅ Wix Premium Plan (required for Velo, custom domain, and advanced features)
- ✅ Wix Velo Developer Mode enabled
- ✅ Custom domain connected (e.g., www.oaktonfootankle.com)
- ✅ Business email configured

### Recommended Wix Apps
- 🔌 **Wix Forms** (included) - Contact forms
- 🔌 **Wix Bookings** (add-on) - Appointment scheduling
- 🔌 **Wix Chat** (optional) - Live chat
- 🔌 **Google Analytics** (free) - Traffic tracking
- 🔌 **Facebook Pixel** (free) - Ad tracking

---

## 2. DATABASE SETUP

### Step 1: Enable Wix Data

1. Open Wix Editor
2. Click **Database** icon in left sidebar
3. Enable **Wix Data**

### Step 2: Create Collections

Create the following database collections:

#### Collection: `ContactSubmissions`

**Purpose**: Store all contact form submissions

**Permissions**:
- Read: None (private)
- Create: Anyone (allows form submissions)
- Update: Admin
- Delete: Admin

**Fields**:

| Field Name | Type | Required | Description |
|------------|------|----------|-------------|
| `_id` | Text | Auto | Unique ID (auto-generated) |
| `name` | Text | Yes | Patient full name |
| `email` | Text | Yes | Patient email |
| `phone` | Text | Yes | Patient phone number |
| `message` | Text | Yes | Patient message/concern |
| `submittedAt` | Date | Yes | Submission timestamp |
| `source` | Text | No | Lead source (default: "Website") |
| `status` | Text | No | Status: "New", "Contacted", "Scheduled", "Closed" |
| `ipAddress` | Text | No | User IP address |
| `userAgent` | Text | No | Browser/device info |
| `updatedAt` | Date | No | Last update timestamp |

**To Create**:
```
1. Database → Add Collection
2. Name: ContactSubmissions
3. Add fields as listed above
4. Set permissions
5. Save
```

#### Collection: `Appointments` (Optional - if using custom booking)

**Purpose**: Store appointment requests

**Fields**:

| Field Name | Type | Required |
|------------|------|----------|
| `_id` | Text | Auto |
| `patientName` | Text | Yes |
| `patientEmail` | Text | Yes |
| `patientPhone` | Text | Yes |
| `preferredDate` | Date | Yes |
| `preferredTime` | Text | Yes |
| `reason` | Text | Yes |
| `doctorPreference` | Text | No |
| `status` | Text | Yes |
| `createdAt` | Date | Yes |

**Status Options**: "Requested", "Confirmed", "Completed", "Cancelled"

---

## 3. FILE STRUCTURE

Your Wix site should have this file structure:

```
wix-site/
├── Public & Backend/
│   ├── Pages/
│   │   ├── Home (Oakton Foot Ankle)  ← Main page
│   │   └── [Other pages if needed]
│   │
│   ├── Backend/
│   │   ├── contactForm.js           ← Contact form handler
│   │   └── emailService.js          ← Email notifications
│   │
│   └── data/
│       ├── ContactSubmissions       ← Database collection
│       └── Appointments (optional)
│
└── Code Files/
    └── home.js                      ← Page code (client-side)
```

---

## 4. CODE IMPLEMENTATION

### Step 1: Enable Velo (Developer Mode)

1. In Wix Editor, click **Dev Mode** (top right)
2. Enable Velo
3. Code panel opens at bottom

### Step 2: Add Page Code

1. Select your **Home page**
2. In Code panel, click **Page Code**
3. Delete existing code
4. **Copy entire `home.js` file** into the page code editor
5. Save (Ctrl/Cmd + S)

### Step 3: Add Backend Files

#### contactForm.js

1. In Code panel, click **Backend** section
2. Click **+ Add .js file**
3. Name: `contactForm.js`
4. **Copy entire `backend/contactForm.js` file**
5. Save

#### emailService.js

1. Same process as above
2. Name: `emailService.js`
3. **Copy entire `backend/emailService.js` file**
4. Save

### Step 4: Configure Element IDs

In your Wix Editor, rename elements to match the code:

#### Header Elements
- Navigation bar: `#header`
- Logo/Brand: `#logo`
- Navigation buttons:
  - `#btnNavHome`
  - `#btnNavAbout`
  - `#btnNavDoctors`
  - `#btnNavServices`
  - `#btnNavContact`
- Phone button: `#btnHeaderPhone`
- Appointment CTA: `#btnHeaderAppointment`

#### Section Elements
- Main page container: `#mainPage`
- Hero section: `#heroSection`
- About section: `#aboutSection`
- Doctors section: `#doctorsSection`
- Services section: `#servicesSection`
- Contact section: `#contactSection`

#### Hero Section Elements
- Primary CTA: `#btnHeroAppointment`
- Phone button: `#btnHeroPhone`

#### Contact Form Elements
- Name input: `#inputName`
- Email input: `#inputEmail`
- Phone input: `#inputPhone`
- Message textarea: `#inputMessage`
- Submit button: `#btnSubmitContact`
- Success message box: `#successBox`
- Error message box: `#errorBox`
- Error text: `#errorText`

#### Service Cards (if using Repeater)
- Repeater: `#serviceCardsRepeater`
- Individual card: `#serviceCard`

#### Mobile Menu (if implemented)
- Menu button: `#mobileMenuButton`
- Menu container: `#mobileMenu`
- Mobile nav buttons:
  - `#btnMobileHome`
  - `#btnMobileAbout`
  - `#btnMobileDoctors`
  - `#btnMobileServices`
  - `#btnMobileContact`

**How to Rename Elements**:
1. Select element in editor
2. Right panel → Click element name at top
3. Rename to match ID above (without #)

---

## 5. SEO CONFIGURATION

### Step 1: Basic SEO Settings

1. **Settings → SEO (Google)**
2. Configure:

```
Site Title: Oakton Foot & Ankle Center | Podiatrist Fairfax VA

Meta Description:
Expert podiatric care in Fairfax, VA. Board-certified foot doctors 
treating heel pain, bunions, diabetic foot care, sports injuries & 
more. Same-day appointments available. Call (703) 352-8888.

Keywords:
podiatrist Fairfax VA, foot doctor Fairfax, ankle specialist Virginia, 
heel pain treatment, bunion surgery, diabetic foot care, 
sports injury podiatrist, Oakton podiatry
```

### Step 2: Home Page SEO

1. Select **Home page**
2. **Settings → Page SEO**
3. Configure:

```
Page Title: 
Expert Foot & Ankle Care | Oakton Foot & Ankle Center

Page Description:
Comprehensive podiatric services in Fairfax, VA. Board-certified 
doctors specializing in heel pain, bunions, diabetic foot care, 
sports injuries, and more. Book your appointment today!

Social Share Image:
Upload your hero image or practice photo (1200x630px recommended)
```

### Step 3: Schema Markup

The code automatically adds Schema.org structured data. Update these values in `home.js`:

```javascript
// Line ~545 in home.js - Update with actual information
const structuredData = {
    "address": {
        "streetAddress": "YOUR_ACTUAL_ADDRESS",  // Update this
        "postalCode": "22030"                     // Update this
    },
    "geo": {
        "latitude": "38.8462",                    // Update this
        "longitude": "-77.3064"                   // Update this
    }
}
```

### Step 4: Sitemap

1. **Settings → SEO Tools → Sitemap**
2. Verify sitemap is enabled
3. URL will be: `https://www.oaktonfootankle.com/sitemap.xml`

### Step 5: Robots.txt

1. **Settings → SEO Tools → robots.txt**
2. Ensure it allows indexing:

```
User-agent: *
Allow: /

Sitemap: https://www.oaktonfootankle.com/sitemap.xml
```

---

## 6. ANALYTICS SETUP

### Google Analytics 4

1. **Settings → Tracking & Analytics**
2. **Connect Google Analytics**
3. Enter your GA4 Measurement ID (G-XXXXXXXXXX)
4. Enable these events:
   - Page views
   - Form submissions
   - Button clicks
   - Scroll tracking

### Google Tag Manager (Optional but Recommended)

1. **Settings → Tracking & Analytics**
2. **Add Google Tag Manager**
3. Enter Container ID (GTM-XXXXXXX)
4. Configure tags:
   - Contact Form Submit
   - Phone Click
   - Appointment Button Click

### Google Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add Property: `https://www.oaktonfootankle.com`
3. Verify ownership (Wix provides automatic verification)
4. Submit sitemap: `https://www.oaktonfootankle.com/sitemap.xml`

### Facebook Pixel (For Ads)

1. **Settings → Tracking & Analytics**
2. **Connect Facebook Pixel**
3. Enter Pixel ID
4. Track these events:
   - Contact Form Submit → "Lead"
   - Appointment Button Click → "Schedule"
   - Phone Click → "Contact"

---

## 7. INTEGRATIONS

### Wix Bookings Setup

**If using Wix Bookings for appointments**:

1. **Add Wix Bookings App**
2. **Configure Services**:
   ```
   Service Name: New Patient Consultation
   Duration: 30 minutes
   Price: Free (or set price)
   Staff: Assign doctors
   ```

3. **Update Code** (in home.js, line ~380):
   ```javascript
   // Uncomment and add your service ID
   function openBookingsModal() {
       wixBookingsFrontend.openBookingsServicePage('YOUR_SERVICE_ID')
   }
   ```

4. **Get Service ID**:
   - Bookings Dashboard → Services
   - Click service → Copy Service ID from URL

### Email Configuration

**Update email addresses** in `backend/emailService.js`:

```javascript
// Line ~28 - Staff notification recipients
to: [
    'office@oaktonfootankle.com',    // Your actual office email
    'doctor@oaktonfootankle.com'     // Additional recipients
],

// Line ~46 - From address
from: {
    email: 'office@oaktonfootankle.com',  // Your domain email
    name: 'Oakton Foot & Ankle Center'
}
```

### Wix CRM

The code automatically creates CRM contacts. Ensure:
1. **Contacts app** is enabled
2. Configure **Contact Labels**:
   - Website Lead
   - New Patient
   - Contacted
   - Scheduled

---

## 8. TESTING

### Pre-Launch Testing Checklist

#### Functionality Tests
- [ ] All navigation links work
- [ ] Smooth scrolling works
- [ ] Contact form submits successfully
- [ ] Form validation works (try invalid data)
- [ ] Success message appears after submission
- [ ] Error messages show for invalid input
- [ ] Phone links work (click-to-call)
- [ ] Appointment buttons scroll to contact form
- [ ] Email notifications send correctly
- [ ] Data saves to database

#### SEO Tests
- [ ] Page title displays correctly in browser
- [ ] Meta description shows in search preview
- [ ] Social share image displays when sharing link
- [ ] Schema markup validates (use [Schema Validator](https://validator.schema.org))
- [ ] Sitemap accessible
- [ ] robots.txt allows indexing

#### Analytics Tests
- [ ] Google Analytics tracking page views
- [ ] Form submission events tracked
- [ ] Button click events tracked
- [ ] Goals set up in GA4
- [ ] Facebook Pixel firing (use Pixel Helper extension)

#### Mobile Tests
- [ ] Site loads on mobile
- [ ] Mobile menu works
- [ ] Forms work on mobile
- [ ] Phone numbers clickable
- [ ] Text is readable
- [ ] Buttons are tappable (min 44x44px)

#### Performance Tests
- [ ] Page load time < 3 seconds
- [ ] Mobile speed score > 70 (PageSpeed Insights)
- [ ] Desktop speed score > 80
- [ ] Images optimized
- [ ] No console errors

---

## 9. LAUNCH CHECKLIST

### Final Steps Before Going Live

#### 1. Content Review
- [ ] All text proofread
- [ ] Doctor information accurate
- [ ] Phone number correct: (703) 352-8888
- [ ] Address correct
- [ ] Office hours correct
- [ ] Service descriptions accurate
- [ ] All images high quality
- [ ] No placeholder text remaining

#### 2. Technical Review
- [ ] Custom domain connected
- [ ] SSL certificate active (HTTPS)
- [ ] Email accounts configured
- [ ] Contact form tested end-to-end
- [ ] Database collections created
- [ ] Backend code deployed
- [ ] All element IDs match code

#### 3. SEO Review
- [ ] Page title set
- [ ] Meta description set
- [ ] Schema markup configured
- [ ] Social images uploaded
- [ ] Sitemap submitted to Google
- [ ] Google Analytics connected
- [ ] Google Tag Manager configured
- [ ] Facebook Pixel installed

#### 4. Legal & Compliance
- [ ] Privacy Policy page created
- [ ] HIPAA disclaimer if needed
- [ ] Cookie notice (if using cookies)
- [ ] Terms of Service page
- [ ] Contact information page

#### 5. Backup & Safety
- [ ] Site duplicated (backup copy)
- [ ] Database backed up
- [ ] Code files saved locally
- [ ] Screenshots of all pages
- [ ] Settings documented

---

## 10. PERFORMANCE OPTIMIZATION

### Image Optimization

1. **Compress all images** before upload
   - Use [TinyPNG](https://tinypng.com) or [Squoosh](https://squoosh.app)
   - Target: < 200KB per image

2. **Use correct formats**:
   - Photos: JPEG or WebP
   - Graphics/logos: PNG or SVG
   - Hero images: WebP (best quality/size ratio)

3. **Set image sizes**:
   - Hero: 1920x1080px max
   - Doctor photos: 600x800px max
   - Service icons: 128x128px max

### Code Optimization

**Already optimized in provided code**:
- ✅ Lazy loading
- ✅ Debounced scroll events
- ✅ Efficient DOM queries
- ✅ Minimal re-renders
- ✅ Async operations

### Wix-Specific Optimizations

1. **Enable Performance Features**:
   - Settings → Advanced → Performance
   - Enable "Fast Loading"
   - Enable "Smart CDN"

2. **Minimize Apps**:
   - Only install necessary apps
   - Remove unused apps

3. **Database Query Optimization**:
   - Use indexes on frequently queried fields
   - Limit query results
   - Use caching where appropriate

---

## 🎯 POST-LAUNCH OPTIMIZATION

### Week 1: Monitor & Fix

- [ ] Check Google Analytics daily
- [ ] Test forms multiple times
- [ ] Monitor contact submissions
- [ ] Check for console errors
- [ ] Review page speed

### Week 2-4: SEO & Content

- [ ] Submit to local directories
- [ ] Set up Google My Business
- [ ] Create content plan
- [ ] Start blog (optional)
- [ ] Request patient reviews

### Month 2+: Growth

- [ ] Run Google Ads (if budget allows)
- [ ] Facebook/Instagram ads
- [ ] Email marketing campaigns
- [ ] Referral program
- [ ] Content marketing

---

## 📞 SUPPORT & RESOURCES

### Wix Resources
- [Wix Help Center](https://support.wix.com)
- [Velo Documentation](https://www.wix.com/velo/reference/)
- [Wix SEO Learning Hub](https://www.wix.com/seo/learn)

### SEO Tools
- [Google Search Console](https://search.google.com/search-console)
- [Google Analytics](https://analytics.google.com)
- [PageSpeed Insights](https://pagespeed.web.dev)

### Testing Tools
- [Schema Validator](https://validator.schema.org)
- [Meta Tags Preview](https://metatags.io)
- [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)

---

## 🚨 COMMON ISSUES & SOLUTIONS

### Issue: Form not submitting
**Solution**: 
1. Check element IDs match code
2. Verify database collection exists
3. Check console for errors
4. Test with valid data

### Issue: Emails not sending
**Solution**:
1. Verify email addresses in code
2. Check Wix email quota
3. Test email addresses are valid
4. Check spam folder

### Issue: Analytics not tracking
**Solution**:
1. Verify Measurement ID is correct
2. Wait 24-48 hours for data
3. Test in incognito mode
4. Check GA4 debug mode

### Issue: Slow page load
**Solution**:
1. Compress images
2. Remove unnecessary apps
3. Minimize custom code
4. Enable Wix performance features

---

## ✅ SUCCESS METRICS

Track these KPIs:

### Traffic Metrics
- Daily/weekly visitors
- Page views
- Bounce rate (target: < 50%)
- Average session duration (target: > 2 min)

### Conversion Metrics
- Contact form submissions
- Phone clicks
- Appointment bookings
- Form completion rate (target: > 30%)

### SEO Metrics
- Google ranking for target keywords
- Organic search traffic
- Click-through rate (CTR)
- Domain authority

### Business Metrics
- New patient appointments
- Cost per lead
- Conversion rate (visitor → patient)
- Return on investment (ROI)

---

## 🎉 YOU'RE READY TO LAUNCH!

Follow this guide step-by-step and you'll have a **professional, SEO-optimized, conversion-focused** website that actually brings in appointments!

**Questions? Issues? Need help?**
- Check Wix Support
- Review code comments
- Test thoroughly before launch

**Good luck with your practice! 🩺**
