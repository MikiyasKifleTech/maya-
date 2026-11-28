// Utility functions for managing photos in the memories section

export interface PhotoInfo {
  id: number
  title: string
  date: string
  location: string
  description: string
  imageUrl: string
  color?: string // Fallback gradient if image fails to load
}

// Your actual photos - update these descriptions to match your memories
export const samplePhotos: PhotoInfo[] = [
  {
    id: 1,
    title: "Our First Picture Ever",
    date: "October 15, 2023",
    location: "Addis Ababa",
    description: "This is the very first picture we ever took together. I remember how nervous and excited I was to finally capture this moment with you. Looking at this photo takes me back to the beginning of our beautiful journey.",
    imageUrl: "/photos/our-memories/photo1.jpg",
    color: "from-pink-300 to-rose-400"
  },
  {
    id: 2,
    title: "First Date Smiles",
    date: "November 3, 2023",
    location: "Favorite Restaurant",
    description: "Our first official date captured forever. I can still remember the butterflies in my stomach and how your smile made everything perfect. This picture proves that the best stories start with simple moments.",
    imageUrl: "/photos/our-memories/photo2.jpg",
    color: "from-orange-300 to-yellow-400"
  },
  {
    id: 3,
    title: "Joyful Together",
    date: "December 20, 2023",
    location: "Special Place",
    description: "The moment we couldn't stop smiling around each other. This picture captures the pure joy I feel when I'm with you. Every time I look at it, I'm reminded of how lucky I am to have you in my life.",
    imageUrl: "/photos/our-memories/photo3.jpg",
    color: "from-purple-300 to-pink-400"
  },
  {
    id: 4,
    title: "First Adventure Together",
    date: "January 25, 2024",
    location: "Exploring Together",
    description: "Our first adventure as a couple. This picture reminds me that with you by my side, every day is an exciting journey. You make even the simplest moments feel like grand adventures.",
    imageUrl: "/photos/our-memories/photo4.jpg",
    color: "from-blue-300 to-purple-400"
  },
  {
    id: 5,
    title: "Growing in Love",
    date: "February 10, 2024",
    location: "Our Special Spot",
    description: "Watching our relationship grow stronger every day. This picture represents how we've built something beautiful together. I cherish every moment we've shared since that first picture.",
    imageUrl: "/photos/our-memories/photo5.jpg",
    color: "from-cyan-300 to-blue-400"
  },
  {
    id: 6,
    title: "Comfortable Together",
    date: "March 5, 2024",
    location: "Home",
    description: "The moment I realized I could be completely myself with you. This picture shows the comfort and peace I feel in your presence. You're my safe place and my happy place.",
    imageUrl: "/photos/our-memories/photo6.jpg",
    color: "from-green-300 to-emerald-400"
  },
  {
    id: 7,
    title: "Beautiful Beginning",
    date: "April 12, 2024",
    location: "Where It All Started",
    description: "Looking back at how far we've come from that first picture. This photo represents the beautiful beginning of our love story. I'm grateful for every moment captured and every moment yet to come.",
    imageUrl: "/photos/our-memories/photo7.jpg",
    color: "from-rose-300 to-pink-400"
  },
  {
    id: 8,
    title: "Her Beautiful Smile",
    date: "May 8, 2024",
    location: "Sunny Day",
    description: "This picture captures your most beautiful smile - the one that lights up my world. Every time I see you smile like this, my heart feels full. You have the most radiant smile I've ever seen.",
    imageUrl: "/photos/our-memories/photo8.jpg",
    color: "from-indigo-300 to-purple-400"
  },
  {
    id: 9,
    title: "Her Kind Eyes",
    date: "June 15, 2024",
    location: "Gentle Moment",
    description: "Your eyes tell a story of kindness, love, and warmth. In this picture, I can see the beautiful soul that captured my heart. Your eyes are windows to the most beautiful person I know.",
    imageUrl: "/photos/our-memories/photo9.jpg",
    color: "from-blue-300 to-indigo-400"
  },
  {
    id: 10,
    title: "Her Natural Beauty",
    date: "July 22, 2024",
    location: "Perfect Setting",
    description: "Your natural beauty shines through in this picture without any pretense. You are beautiful inside and out, and this photo captures your authentic self that I fell in love with.",
    imageUrl: "/photos/our-memories/photo10.jpg",
    color: "from-yellow-300 to-orange-400"
  },
  {
    id: 11,
    title: "The Woman I Love",
    date: "August 30, 2024",
    location: "Memorable Day",
    description: "This picture perfectly captures everything I love about you - your strength, your grace, your beauty, and your spirit. You are everything I ever wanted and more than I ever dreamed.",
    imageUrl: "/photos/our-memories/photo11.jpg",
    color: "from-red-300 to-pink-400"
  }
]

// Function to get photo by ID
export const getPhotoById = (id: number): PhotoInfo | undefined => {
  return samplePhotos.find(photo => photo.id === id)
}

// Function to get next photo
export const getNextPhoto = (currentId: number): PhotoInfo => {
  const currentIndex = samplePhotos.findIndex(photo => photo.id === currentId)
  const nextIndex = (currentIndex + 1) % samplePhotos.length
  return samplePhotos[nextIndex]
}

// Function to get previous photo
export const getPrevPhoto = (currentId: number): PhotoInfo => {
  const currentIndex = samplePhotos.findIndex(photo => photo.id === currentId)
  const prevIndex = (currentIndex - 1 + samplePhotos.length) % samplePhotos.length
  return samplePhotos[prevIndex]
}

// Function to load photo from URL with fallback
export const loadPhoto = (photo: PhotoInfo): string => {
  // In a real app, you would check if the image exists
  // For now, return the imageUrl or use gradient as fallback
  return photo.imageUrl
}

// Instructions for adding real photos
export const photoSetupInstructions = `
HOW TO ADD YOUR REAL PHOTOS:

1. Create folder structure:
   public/
   └── photos/
       └── our-memories/
           ├── photo1.jpg
           ├── photo2.jpg
           ├── photo3.jpg
           ├── photo4.jpg
           ├── photo5.jpg
           └── photo6.jpg

2. Update the samplePhotos array above:
   - Replace imageUrl with your actual photo paths
   - Update titles, dates, locations, and descriptions
   - Add more photos if needed

3. Recommended photo sizes:
   - Thumbnail: 400x300px
   - Full size: 1200x800px
   - Formats: JPG, PNG, WebP

4. Image optimization tips:
   - Compress images for faster loading
   - Use descriptive filenames
   - Maintain aspect ratio
`

// Create the folder structure automatically
export const createPhotoFolders = async (): Promise<void> => {
  console.log('Creating photo folder structure...')
  console.log('Please create the following folders manually:')
  console.log('public/photos/our-memories/')
  console.log('Then add your photos to the our-memories folder')
}