# 🚀 QUICK START - 15 MINUTES TO LIVE

## STEP 1: ENABLE VELO (2 min)
```
Wix Editor → Dev Mode (top right) → Enable
```

## STEP 2: CREATE DATABASE (3 min)
```
Database Icon → Add Collection:
Name: ContactSubmissions
Fields: name, email, phone, message, submittedAt, status
Permissions: Create=Anyone, Read/Update/Delete=Admin
```

## STEP 3: ADD CODE (5 min)

### Page Code (home.js)
```
Select Home Page → Code Panel → Page Code
→ Copy/Paste entire home.js file
→ Save (Ctrl+S)
```

### Backend Files
```
Code Panel → Backend → + Add File:

1. contactForm.js → Copy/paste backend/contactForm.js
2. emailService.js → Copy/paste backend/emailService.js

Save both files
```

## STEP 4: RENAME ELEMENTS (3 min)

**Critical IDs** (select element → rename):
- Contact form inputs: `inputName`, `inputEmail`, `inputPhone`, `inputMessage`
- Submit button: `btnSubmitContact`
- Success box: `successBox`
- Error box: `errorBox`
- Sections: `heroSection`, `aboutSection`, `doctorsSection`, `servicesSection`, `contactSection`

## STEP 5: UPDATE CONFIG (2 min)

In **backend/emailService.js**, update:
```javascript
Line 28: to: ['YOUR_EMAIL@gmail.com']
Line 46: from: { email: 'YOUR_EMAIL@yourdomain.com' }
```

In **home.js**, update:
```javascript
Line 550: Address, latitude, longitude (for Schema)
```

## STEP 6: TEST & PUBLISH

1. **Preview** site
2. Submit test contact form
3. Check database for entry
4. Check email received
5. **Publish** site

---

## 📋 ELEMENT ID CHEATSHEET

```
HEADER
├─ #header (header container)
├─ #btnNavHome, #btnNavAbout, #btnNavDoctors, #btnNavServices, #btnNavContact
├─ #btnHeaderPhone
└─ #btnHeaderAppointment

SECTIONS
├─ #mainPage (page container)
├─ #heroSection
├─ #aboutSection
├─ #doctorsSection
├─ #servicesSection
└─ #contactSection

HERO
├─ #btnHeroAppointment
└─ #btnHeroPhone

CONTACT FORM
├─ #inputName
├─ #inputEmail
├─ #inputPhone
├─ #inputMessage
├─ #btnSubmitContact
├─ #successBox
├─ #errorBox
└─ #errorText

MOBILE (optional)
├─ #mobileMenuButton
├─ #mobileMenu
└─ #btnMobileHome, #btnMobileAbout, etc.
```

---

## ⚙️ SETTINGS TO CONFIGURE

### SEO (Settings → SEO)
```
Site Title: Oakton Foot & Ankle Center | Podiatrist Fairfax VA
Description: Expert podiatric care... (see SETUP_GUIDE.md)
Keywords: podiatrist Fairfax VA, foot doctor, etc.
```

### Analytics (Settings → Tracking)
```
Google Analytics: Add GA4 ID (G-XXXXXXXXXX)
Facebook Pixel: Add Pixel ID (optional)
Google Tag Manager: Add Container ID (GTM-XXXXXXX)
```

### Domain (Settings → Domains)
```
Connect custom domain: www.oaktonfootankle.com
```

---

## 🎯 FEATURES INCLUDED

✅ **Smooth Scrolling Navigation**
✅ **Contact Form with Validation**
✅ **Database Storage** (Wix Data)
✅ **Email Notifications** (staff + patient)
✅ **CRM Integration** (auto-create contacts)
✅ **SEO Optimization** (Schema, meta tags)
✅ **Analytics Tracking** (GA4, events)
✅ **Mobile Responsive**
✅ **Error Handling**
✅ **Conversion Tracking**

---

## 🐛 TROUBLESHOOTING

**Form not working?**
→ Check element IDs match code
→ Verify database collection exists
→ Check browser console for errors

**Emails not sending?**
→ Update email addresses in emailService.js
→ Test email addresses are valid
→ Check spam folder

**Analytics not tracking?**
→ Verify GA4 ID is correct
→ Wait 24h for data
→ Use GA4 DebugView

---

## 📊 SUCCESS METRICS TO TRACK

- Contact form submissions/week
- Phone button clicks
- Time on site (target: >2 min)
- Bounce rate (target: <50%)
- New patient appointments
- Google ranking for "podiatrist Fairfax VA"

---

## 🆘 NEED HELP?

1. Check `SETUP_GUIDE.md` for detailed instructions
2. Review code comments
3. [Wix Velo Documentation](https://www.wix.com/velo/reference/)
4. [Wix Support Center](https://support.wix.com)

---

## 🎉 YOU'RE ALL SET!

This is a **production-ready, SEO-optimized** website that will:
- Rank in Google searches
- Convert visitors to patients
- Track all important metrics
- Handle appointments efficiently

**Now go launch and get those bookings! 🩺📈**
