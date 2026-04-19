# Oaxaca Website - Media Assets Summary

## Downloaded Media Files

### Videos (2)
| File | Size | Use | Location |
|------|------|-----|----------|
| `hero-video.mp4` | 5.1MB | Homepage hero background (Mexican food/tacos) | index.html - Hero section |
| `chef-cooking.mp4` | 4.2MB | Optional: Experience section or catering | Available for future use |

### Images (8)
| File | Size | Use | Location |
|------|------|-----|----------|
| `tamales.jpg` | 233KB | Experience section image | index.html - Tamale photo |
| `mole-enchiladas.jpg` | 156KB | Mole cards background | moles.html - Mole section |
| `guacamole.jpg` | 502KB | Appetizer/menu imagery | Available for menu page |
| `catering-buffet.jpg` | 243KB | Catering page background | catering.html - Event imagery |
| `hero-poster.jpg` | 156KB | Hero video poster/thumbnail | index.html - Fallback image |
| `mole-negro.jpg` | 90KB | Mole Negro card image | moles.html - Specific mole |
| `mole-rojo.jpg` | 80KB | Mole Rojo card image | moles.html - Specific mole |
| `catering-taco-bar.jpg` | 108KB | Taco bar catering package | catering.html - Package imagery |

## Media Implementation Status

### ✅ Implemented
- Hero video background with Mexican food/tortillas animation
- Tamales photo in Experience section (replaces emoji)
- Mole image overlay on mole cards
- Hero poster image for video fallback

### 🎨 Recommendations for Enhancement

#### Menu Page (`menu.html`)
Add dish photos to menu item cards:
```html
<!-- Example for Appetizers section -->
<div class="menu-item">
    <img src="guacamole.jpg" alt="Guacamole" class="dish-preview">
    <h3>Guacamole y Totopos</h3>
    <span class="price">$10.95</span>
</div>
```

#### Catering Page (`catering.html`)
Add package photos to each catering option:
```html
<!-- Taco Bar Package -->
<div class="package-card popular">
    <img src="catering-taco-bar.jpg" alt="Taco Bar" class="package-preview">
    <h3>Taco Bar / Taquiza</h3>
    ...
</div>
```

#### Heritage Section (`index.html`)
Add cooking/chef imagery to enhance storytelling:
- Use `chef-cooking.mp4` or images in the heritage/heritage-visual section

## Technical Details

### Video Specifications
- **Format**: MP4 (H.264 codec)
- **Resolution**: 1280x720 (medium quality for balance)
- **Duration**: 10-17 seconds (looping)
- **Playback**: Autoplay, muted, loop

### Image Specifications
- **Format**: JPEG
- **Sizes**: 80KB - 502KB (optimized for web)
- **Display**: Responsive with object-fit cover

## Future Media Opportunities

1. **7 Mole Photos** - Individual photos for each mole type
2. **Dish Photography** - Actual photos of restaurant's dishes
3. **Chef/Team Photos** - Add personal touch to heritage section
4. **Restaurant Interior** - Show ambiance for dine-in section
5. **Event Photos** - Real catering events for social proof

## Asset Credits

All media from Pixabay.com - Free for commercial use, no attribution required:
- Mexican Food/Taco Video: Pixabay user flutie8211
- Tamales Photo: Pixabay user Vicafree
- Mole/Enchiladas Photo: Pixabay user xkontrol
- Guacamole Photo: Pixabay user catceeq
- Catering Buffet Photo: Pixabay user andreaegger

Total Media Size: ~11MB (well within modern web standards)
