# 💖 Hello Kitty Romantic Website

A beautiful, romantic website with a Hello Kitty theme, created for your special someone. This website is designed to be a heartfelt digital gift with interactive surprises.

## Features

### 🎁 **Five Beautiful Sections**

1. **Welcome Screen**
   - Hello Kitty character illustration
   - "HELLO MY LOVE!" greeting
   - Interactive "YES PLEASE" and "NO THANKS" buttons
   - Smooth animations and floating hearts

2. **Surprise Gifts Section**
   - 4 clickable gift cards in a 2x2 grid
   - Animated gift reveals with sparkle effects
   - Progress tracker
   - Detailed gift descriptions

3. **Bouquet Section**
   - Beautiful pink rose bouquet animation
   - Romantic message cards on both sides
   - Floating petal animations
   - Heartfelt messages

4. **Our Little Moments**
   - 6 Polaroid-style photo frames
   - Hello Kitty stickers decoration
   - Clickable photos with full-screen view
   - Easy to replace with your own photos

5. **Our Special Song**
   - Dual-column layout with personal story
   - Functional music player with controls
   - Album cover with vinyl animation
   - Volume control and progress bar

### ✨ **Special Features**

- **Fully Responsive**: Works on mobile, tablet, and desktop
- **Interactive Elements**: All buttons and cards are clickable
- **Animations**: Smooth transitions with Framer Motion
- **Hello Kitty Theme**: Consistent pink color palette
- **Easy Customization**: Simple to replace images, text, and music
- **No QR Scanning**: Direct access to the welcome screen

## 🎨 Color Palette

- **Main Background**: `#F8A9C5` (soft pastel pink)
- **Content Panels**: `#FFE5EB` (very light pink)
- **Primary Pink**: `#F4A0BC`
- **Border Color**: `#C96F8D` (dusty pink)
- **Text Colors**: Dark rose pink and soft brown

## 🖋️ Typography

- **Headings**: Fredoka (bold, rounded, playful)
- **Body Text**: Quicksand (soft, readable)
- **Romantic Messages**: Dancing Script (elegant cursive)

## 🚀 Getting Started

### Installation

1. Navigate to the project directory:
   ```bash
   cd d:\maya
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit:
   ```
   http://localhost:3000
   ```

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🛠️ Customization Guide

### 1. **Replace Images**
   - **Welcome Screen**: Update the Hello Kitty illustration
   - **Memories Section**: Replace the 6 photo placeholders with your own images
   - **Song Section**: Update the album cover image

### 2. **Update Text Content**
   - Edit text in each component file
   - Update romantic messages in `BouquetSection.tsx`
   - Modify memory descriptions in `MemoriesSection.tsx`
   - Change the song story in `SongSection.tsx`

### 3. **Add Your Song**
   - Replace the music player with your own audio file
   - Update song details (title, artist, album)
   - Modify the "Why This Song Is Ours" story

### 4. **Change Colors**
   - Edit colors in `tailwind.config.js`
   - Update CSS variables in `index.css`
   - Modify gradient colors in components

## 📁 Project Structure

```
d:\maya\
├── src\
│   ├── components\
│   │   ├── WelcomeScreen.tsx
│   │   ├── SurpriseGifts.tsx
│   │   ├── BouquetSection.tsx
│   │   ├── MemoriesSection.tsx
│   │   ├── SongSection.tsx
│   │   └── HomeButton.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public\
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🎯 Key Components

- **WelcomeScreen**: Initial greeting with Hello Kitty character
- **SurpriseGifts**: Interactive gift cards with reveal animations
- **BouquetSection**: Animated bouquet with romantic messages
- **MemoriesSection**: Photo gallery with Polaroid frames
- **SongSection**: Music player with personal story
- **HomeButton**: Navigation button to return to welcome screen

## 💝 Personalization Tips

1. **Add Personal Photos**: Replace the placeholder photos with your special moments
2. **Custom Messages**: Update all romantic messages with your own words
3. **Your Special Song**: Add a song that's meaningful to your relationship
4. **Personal Details**: Include inside jokes, special dates, or shared memories
5. **Surprise Elements**: Consider adding more interactive surprises

## 📱 Responsive Design

- Mobile-friendly navigation
- Adaptive layouts for different screen sizes
- Touch-friendly buttons and interactions
- Optimized images and animations

## 🎭 Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Custom Fonts** - Fredoka, Quicksand, Dancing Script

## 🤝 Contributing

This is a personal project, but feel free to:
1. Report issues
2. Suggest improvements
3. Share your customization ideas

## 📄 License

This is a personal project created with love. Feel free to use and modify it for your own romantic gestures!

---

**Made with 💖 for someone special**

*Note: All Hello Kitty imagery and branding is used for personal, non-commercial purposes only.*


## 📸 **Adding Your Photos to Memories Section**

### **Folder Structure:**
```
public/
└── photos/
    └── our-memories/
        ├── photo1.jpg
        ├── photo2.jpg
        ├── photo3.jpg
        ├── photo4.jpg
        ├── photo5.jpg
        └── photo6.jpg
```

### **Steps to Add Photos:**

1. **Copy your photos** to the folder:
   ```
   d:\maya\public\photos\our-memories\
   ```

2. **Name your photos** sequentially:
   - `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, etc.

3. **Update the photo data** in `src/utils/photoUtils.ts`:
   ```typescript
   export const samplePhotos: PhotoInfo[] = [
     {
       id: 1,
       title: "Your Memory Title",
       date: "Your Date",
       location: "Your Location",
       description: "Your personal memory description",
       imageUrl: "/photos/our-memories/photo1.jpg", // Your photo path
       color: "from-pink-300 to-rose-400" // Fallback gradient
     },
     // ... update other photos
   ]
   ```

4. **Photo requirements:**
   - **Format**: JPG, PNG, or WebP
   - **Size**: 400x300px for thumbnails, 1200x800px for full view
   - **Naming**: Use consistent naming (photo1, photo2, etc.)

### **Enhanced Photo Modal Features:**
- ✅ **Navigation arrows** to browse photos
- ✅ **Download button** for photos
- ✅ **Photo counter** (1/6, 2/6, etc.)
- ✅ **Full details panel** with date, location, description
- ✅ **Memory notes** section
- ✅ **Hello Kitty stickers** throughout
- ✅ **Responsive layout** for all screen sizes

### **Testing Your Photos:**
1. Place your photos in the folder
2. Restart the development server if running
3. Click on any photo in the Memories section
4. Use arrows to navigate between photos
5. Check that all photos load correctly

### **Troubleshooting:**
- **Photos not showing?** Check file paths in `photoUtils.ts`
- **Slow loading?** Optimize image sizes (compress images)
- **Wrong aspect ratio?** Ensure photos are properly cropped
- **Need more photos?** Add more entries to the `samplePhotos` array

The photo modal now has a beautiful split layout with the photo on the left (60%) and details on the right (40%), just like modern photo gallery apps!


## 🌹 **Enhanced Bouquet Section**

The bouquet section has been completely redesigned with:

### **Beautiful Realistic Roses:**
- **9 detailed roses** with layered 3D petals
- **Three color variations**: Soft pink, blush pink, and white roses
- **Realistic stems and leaves** with natural green colors
- **Layered petal effects** for depth and realism

### **Bouquet Details:**
- **Soft pink wrapping paper** with polka dot pattern
- **Elegant pink satin ribbon** with bow and tails
- **Glass vase** with water reflection effect
- **Baby's breath** filler flowers
- **Floating rose petals** animation
- **Sparkle effects** around the bouquet

### **Interactive Features:**
- **Smooth entrance animations** for each rose
- **Gentle swaying motion** for leaves
- **Floating petal particles** throughout
- **Romantic message cards** on both sides
- **Heartbeat pulse effect** on decorative hearts

## 🎵 **Adding Your Special Song**

### **Folder Structure:**
```
public/
└── music/
    ├── our-song.mp3          (Your special song)
    └── album-cover.jpg       (Album cover artwork)
```

### **Quick Setup:**
1. **Create folder:** `d:\maya\public\music/`
2. **Add your song** as `our-song.mp3`
3. **Add album cover** as `album-cover.jpg`
4. **Update details** in `SongSection.tsx`

### **File Requirements:**
- **Audio:** MP3 format, under 10MB, 192kbps+
- **Cover Art:** JPG/PNG, square aspect ratio, 400x400px minimum
- **Details:** Update song title, artist, and album in the component

### **Enhanced Music Player Features:**
- ✅ **Split layout** (60% story, 40% player)
- ✅ **Vinyl record spinning** animation
- ✅ **Play/pause controls** with visual feedback
- ✅ **Progress bar** with seek functionality
- ✅ **Volume control** slider
- ✅ **Album artwork** display
- ✅ **Romantic story panel** for personal message

## 🎨 **Design Consistency**

All sections maintain the **Hello Kitty pink theme**:

- **Colors:** #F8A9C5, #FFE5EB, #F4A0BC, #C96F8D
- **Typography:** Fredoka (headings), Quicksand (body), Dancing Script (romantic)
- **Visual Elements:** Hello Kitty patterns, hearts, bows, sparkles
- **Animations:** Smooth Framer Motion transitions throughout

## 🚀 **Complete Feature List**

### **✅ All 5 Sections Working:**
1. **Welcome Screen** - Interactive Hello Kitty greeting
2. **Surprise Gifts** - 4 clickable gifts with animations
3. **Enhanced Bouquet** - 9 realistic roses with messages
4. **Photo Memories** - 7 photos with enhanced modal
5. **Special Song** - Music player ready for your song

### **✅ Interactive Elements:**
- All buttons with hover/click feedback
- Smooth section transitions
- Navigation between photos
- Music playback controls
- Download functionality for photos

### **✅ Responsive Design:**
- Mobile-friendly layouts
- Touch-optimized interactions
- Adaptive grid systems
- Performance-optimized animations

The website is now **complete and ready** for your personal touches! Add your song, finalize photo descriptions, and share with your girlfriend! 💝