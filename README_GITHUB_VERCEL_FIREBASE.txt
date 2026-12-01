================================================================
  GITHUB + VERCEL + FIREBASE REAL-TIME SYNC SETUP GUIDE
  Developed By MahaIndustries • Prop. Ankit Sharma • 7500343487
================================================================

1. GITHUB PAR UPLOAD KAREIN:
   a) GitHub.com par naya repository banayein (e.g. "mahaindustries-erp").
   b) "Vercel_GitHub_Deploy" folder ke andar ki 3 files upload karein:
      - index.html
      - vercel.json
      - sw.js

2. VERCEL PAR 1-CLICK DEPLOY KAREIN (LIVE WEBSITE + PWA):
   a) Vercel.com par GitHub se login karein -> "Add New Project" -> apna repo select karein -> "Deploy" dabaye.
   b) 30 second mein aapko permanent HTTPS URL mil jayega (e.g. https://mahaindustries-erp.vercel.app).
   c) Is URL ko Phone (Chrome -> Install App) aur PC par install kar lein — offline bhi 100% chalega!

3. FIREBASE REAL-TIME SYNC & AUTO-BACKUP SETUP:
   a) console.firebase.google.com par apna project kholein -> "Realtime Database" -> "Create Database".
   b) Database URL copy karein (jaise: https://your-app-default-rtdb.firebaseio.com).
   c) MahaIndustries ERP kholein -> Top bar mein "☁️ Sync" button par click karein -> URL paste karke "Save & Sync Now" dabaye.
   d) Bas! Ab jab bhi internet hoga, phone aur PC dono par real-time data aur daily auto-backup Firebase mein sync hota rahega; offline hone par sara data phone/PC mein save rahega aur net aate hi apne aap sync ho jayega!
