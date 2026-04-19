# How to Add Stock Photos & Videos to Your Oaxaca Website

## Quick Start

1. **Pick sources** from the free options below
2. **Download** the media files
3. **Save them** in the `OaxacaTest` folder
4. **Done** - the site automatically uses them!

---

## Free Stock Media Sources (No Payment Required)

### Video Sources
| Website | Best For | Link |
|---------|----------|------|
| **Pexels Videos** | Food videos, cooking, ambiance | https://www.pexels.com/search/videos/ |
| **Mixkit** | Professional food footage | https://mixkit.co/free-stock-video/ |
| **Pixabay Videos** | General food/cooking | https://pixabay.com/videos/ |

### Image Sources
| Website | Best For | Link |
|---------|----------|------|
| **Unsplash** | High-quality lifestyle food | https://unsplash.com/s/photos/mexican-food |
| **Pexels Photos** | Restaurant/food imagery | https://www.pexels.com/search/mexican%20food/ |
| **Pixabay Photos** | Variety of food photos | https://pixabay.com/images/search/mexican%20food/ |

---

## What to Download (Recommended List)

### 1. Hero Background Video (Biggest Impact!)
**File name:** `hero-video.mp4`
**Where to put it:** `OaxacaTest/hero-video.mp4`

**Search terms:**
- "Mexican cooking"
- "Tortillas being made"
- "Mole stirring"
- "Chili peppers roasting"
- "Mexican restaurant kitchen"

**Technical specs:**
- Max 5MB (keep it light!)
- 15-30 seconds looping
- Horizontal (landscape) orientation
- MP4 format

**Example Pexels searches that work:**
- https://www.pexels.com/search/videos/mexican%20food/
- https://www.pexels.com/search/videos/tortillas/

### 2. Tamales/Experience Image
**File name:** `tamales.jpg`
**Where to put it:** `OaxacaTest/tamales.jpg`

**Search terms:**
- "Homemade tamales"
- "Mexican tamales banana leaf"
- "Traditional Mexican food"

**Technical specs:**
- High resolution (at least 800x600)
- JPEG format
- Warm lighting looks best

### 3. Hero Poster Image (Optional)
**File name:** `hero-poster.jpg`
**Where to put it:** `OaxacaTest/hero-poster.jpg`

This shows while video loads. Use the same image you'd use as a thumbnail.

---

## Where Files Should Go

Your folder should look like this:
```
OaxacaTest/
├── index.html
├── menu.html
├── catering.html
├── moles.html
├── styles.css
├── script.js
├── oaxLogo-removebg-preview.png
├── hero-video.mp4        ← DOWNLOAD THIS
├── tamales.jpg           ← DOWNLOAD THIS
└── hero-poster.jpg       ← OPTIONAL
```

---

## The Code Already Works

The website is **ready** - it will:
- ✅ Show the video if you add `hero-video.mp4`
- ✅ Fall back to gradients if no video
- ✅ Show the image if you add `tamales.jpg`
- ✅ Fall back to emoji placeholder if no image

**No code changes needed** - just add the files!

---

## Sample Search Links

### Video Searches (Copy these URLs)
1. Pexels Mexican Food Videos:
   https://www.pexels.com/search/videos/mexican%20food/

2. Pexels Tortilla Videos:
   https://www.pexels.com/search/videos/tortilla/

3. Mixkit Mexican Food:
   https://mixkit.co/free-stock-video/food/mexican/

### Image Searches
1. Unsplash Tamales:
   https://unsplash.com/s/photos/tamales

2. Pexels Oaxacan Food:
   https://www.pexels.com/search/oaxacan%20food/

3. Pexels Mole:
   https://www.pexels.com/search/mole%20sauce/

---

## Video Download Tips

1. **Look for "free download" button** - usually bright colored
2. **Choose highest quality** available (1080p or 720p)
3. **Keep file size under 5MB** - trim length if needed
4. **Convert to MP4** if needed (many converters online are free)

### If video is too big:
- Trim the length (15 seconds is perfect)
- Use an online compressor: https://freeconvert.com/compress-video

---

## Image Download Tips

1. **Choose "Large" or "Original" size**
2. **JPEG format** works best
3. **Avoid images with watermarks**
4. **Warm, natural lighting** looks most authentic

---

## Quick Test

After downloading:
1. Open `index.html` in your browser
2. You should see the video playing in the hero
3. If nothing changes, refresh the page (Ctrl+Shift+R)
4. Check the file is named exactly `hero-video.mp4`

---

## Need Help?

If videos/images don't show:
1. Open browser's Developer Console (F12)
2. Check "Errors" tab for file path issues
3. Make sure filenames match exactly (case-sensitive)
4. Try a different browser

---

## Budget Option: Stock Photo Subscriptions

If you want premium quality:
- **Shutterstock** ($29/month, huge library)
- **Adobe Stock** ($24/month, integrates with Creative Cloud)
- **iStock** ($15/month, smaller but curated)

**Not recommended** - free sources have plenty of great options!

---

## Legal Note

All resources listed are **royalty-free** and **attribution not required** (but optional if you want to give credit). You can use them for commercial websites.

---

## Want More Sections with Images?

You can easily add images to:
- **Menu item cards** - just add `<img>` tags with dish photos
- **Mole section** - mole close-ups
- **Catering packages** - event photos

Just follow the same pattern - save the image in the folder and reference it in the HTML!
