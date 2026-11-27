# 🎵 How to Upload Your Special Song

## 📁 **Folder Structure for Music:**

Create this folder structure:
```
d:\maya\public\music\
├── our-song.mp3          (Your special song)
└── album-cover.jpg       (Album cover image)
```

## 🎶 **Steps to Add Your Song:**

### **Step 1: Prepare Your Files**
1. **Convert your song** to MP3 format (recommended)
2. **Find or create** an album cover image (JPG or PNG)
3. **Name them:**
   - `our-song.mp3` (your special song)
   - `album-cover.jpg` (album artwork)

### **Step 2: Create Music Folder**
```bash
# Create the music folder
mkdir d:\maya\public\music
```

### **Step 3: Copy Your Files**
Copy your files to:
```
d:\maya\public\music\our-song.mp3
d:\maya\public\music\album-cover.jpg
```

### **Step 4: Update SongSection Component**
Edit `d:\maya\src\components\SongSection.tsx`:

Find and update these lines (around line 200-220):

```typescript
// Current (around line 208-210):
<h3 className="text-2xl font-bold text-hello-kitty-text font-fredoka">
  Our Song
</h3>
<p className="text-hello-kitty-brown font-quicksand">
  Artist: Special Someone
</p>

// Update to:
<h3 className="text-2xl font-bold text-hello-kitty-text font-fredoka">
  [Your Song Title]
</h3>
<p className="text-hello-kitty-brown font-quicksand">
  Artist: [Artist Name]
</p>
<p className="text-hello-kitty-text font-quicksand mt-2">
  Album: [Album Name]
</p>
```

### **Step 5: Update Album Cover**
In `SongSection.tsx`, find the album cover section (around line 150-180):

```typescript
// Current gradient background:
<div className="aspect-square rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 shadow-2xl overflow-hidden">

// Replace with your album cover:
<div className="aspect-square rounded-2xl bg-cover bg-center shadow-2xl overflow-hidden"
  style={{ backgroundImage: 'url("/music/album-cover.jpg")' }}>
```

### **Step 6: Add Real Audio Player (Optional)**
For actual audio playback, add this to `SongSection.tsx`:

```typescript
// Add near the top of the component:
const audioRef = useRef<HTMLAudioElement>(null)

// Update the togglePlay function:
const togglePlay = () => {
  if (audioRef.current) {
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }
}

// Add this audio element in the return statement (near the bottom):
<audio
  ref={audioRef}
  src="/music/our-song.mp3"
  onTimeUpdate={() => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
      setDuration(audioRef.current.duration || 180)
    }
  }}
  onEnded={() => setIsPlaying(false)}
  className="hidden"
/>
```

## 🎧 **Music Requirements:**

### **Audio File:**
- **Format:** MP3 (recommended), WAV, or OGG
- **Bitrate:** 192kbps or higher for quality
- **Duration:** 3-5 minutes ideal
- **Size:** Under 10MB recommended

### **Album Cover:**
- **Format:** JPG or PNG
- **Size:** 400x400px minimum, 800x800px ideal
- **Aspect Ratio:** Square (1:1)
- **Quality:** High resolution, clear image

## 🔧 **Alternative: Use External Music Service**

If you prefer using Spotify, YouTube, or SoundCloud:

1. **Get embed code** from your music service
2. **Replace the music player** in `SongSection.tsx`
3. **Example for Spotify embed:**

```typescript
// Replace the entire music player section with:
<iframe
  src="https://open.spotify.com/embed/track/YOUR_TRACK_ID"
  width="100%"
  height="80"
  frameBorder="0"
  allow="encrypted-media"
  className="rounded-2xl"
></iframe>
```

## 💡 **Tips for Best Experience:**

1. **Test the audio** before adding
2. **Optimize file sizes** for faster loading
3. **Choose meaningful artwork** that represents your relationship
4. **Update the romantic story** in the left panel
5. **Add personal lyrics** or meaningful quotes

## 🚀 **Quick Setup Summary:**

1. **Create folder:** `d:\maya\public\music/`
2. **Add files:** `our-song.mp3` and `album-cover.jpg`
3. **Update SongSection.tsx** with your song details
4. **Replace album cover** background with your image
5. **Add audio player** code for real playback
6. **Test everything** at http://localhost:3000

## 🎯 **SongSection Features Ready:**
- ✅ **Split layout** (story left, player right)
- ✅ **Play/pause controls** with animations
- ✅ **Progress bar** and volume control
- ✅ **Vinyl record spinning** effect
- ✅ **Hello Kitty decorations**
- ✅ **Romantic story panel**
- ✅ **Responsive design**

Your special song will make this website truly personal and memorable! 🎵💖