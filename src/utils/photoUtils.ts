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
    title: "Our First Meeting",
    date: "October 15, 2023",
    location: "Addis Ababa",
    description: "The day we first met at that cozy café. I remember how your smile lit up the room and my heart skipped a beat when we talked for hours.",
    imageUrl: "/photos/our-memories/photo1.jpg",
    color: "from-pink-300 to-rose-400"
  },
  {
    id: 2,
    title: "First Date Night",
    date: "November 3, 2023",
    location: "Fancy Restaurant",
    description: "Our first official date where we dressed up and had the most amazing dinner. I couldn't stop looking at you all night.",
    imageUrl: "/photos/our-memories/photo2.jpg",
    color: "from-orange-300 to-yellow-400"
  },
  {
    id: 3,
    title: "Beach Sunset",
    date: "December 20, 2023",
    location: "Red Sea Beach",
    description: "Watching the sunset together by the ocean, holding hands as the sky turned orange and pink. I felt complete with you by my side.",
    imageUrl: "/photos/our-memories/photo3.jpg",
    color: "from-purple-300 to-pink-400"
  },
  {
    id: 4,
    title: "Birthday Surprise",
    date: "January 25, 2024",
    location: "My Home",
    description: "The surprise birthday party you organized for me. Seeing how much effort you put into making me happy made me realize how lucky I am.",
    imageUrl: "/photos/our-memories/photo4.jpg",
    color: "from-blue-300 to-purple-400"
  },
  {
    id: 5,
    title: "Mountain Hike",
    date: "February 10, 2024",
    location: "Entoto Mountain",
    description: "Our adventurous hike where we reached the top together. The view was beautiful, but not as beautiful as you smiling at me.",
    imageUrl: "/photos/our-memories/photo5.jpg",
    color: "from-cyan-300 to-blue-400"
  },
  {
    id: 6,
    title: "Rainy Day Cuddles",
    date: "March 5, 2024",
    location: "Home Sweet Home",
    description: "That cozy rainy day we spent cuddled up watching movies. Feeling your warmth and hearing your laughter was pure happiness.",
    imageUrl: "/photos/our-memories/photo6.jpg",
    color: "from-green-300 to-emerald-400"
  },
  {
    id: 7,
    title: "Our Special Anniversary",
    date: "April 12, 2024",
    location: "Romantic Garden",
    description: "Celebrating our anniversary surrounded by flowers. Every moment with you feels like a celebration of love.",
    imageUrl: "/photos/our-memories/photo7.jpg",
    color: "from-rose-300 to-pink-400"
  },
  {
    id: 8,
    title: "Coffee Morning",
    date: "May 8, 2024",
    location: "Favorite Café",
    description: "Our lazy Sunday morning coffee dates where we talk about everything and nothing at the same time.",
    imageUrl: "/photos/our-memories/photo8.jpg",
    color: "from-indigo-300 to-purple-400"
  },
  {
    id: 9,
    title: "Stargazing Night",
    date: "June 15, 2024",
    location: "Countryside",
    description: "Laying under the stars together, pointing at constellations and dreaming about our future.",
    imageUrl: "/photos/our-memories/photo9.jpg",
    color: "from-blue-300 to-indigo-400"
  },
  {
    id: 10,
    title: "Festival Fun",
    date: "July 22, 2024",
    location: "Cultural Festival",
    description: "Dancing and laughing together at the festival, feeling the joy of being young and in love.",
    imageUrl: "/photos/our-memories/photo10.jpg",
    color: "from-yellow-300 to-orange-400"
  },
  {
    id: 11,
    title: "Surprise Gift Day",
    date: "August 30, 2024",
    location: "Special Spot",
    description: "The day you surprised me with that thoughtful gift that showed how well you know me.",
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