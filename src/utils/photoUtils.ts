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
    title: "Special Moment 1",
    date: "Your Date Here",
    location: "Your Location",
    description: "Describe this beautiful memory with your girlfriend. What made this moment special? How did you feel?",
    imageUrl: "/photos/our-memories/photo1.jpg",
    color: "from-pink-300 to-rose-400"
  },
  {
    id: 2,
    title: "Special Moment 2",
    date: "Your Date Here",
    location: "Your Location",
    description: "Describe this beautiful memory with your girlfriend. What made this moment special? How did you feel?",
    imageUrl: "/photos/our-memories/photo2.jpg",
    color: "from-orange-300 to-yellow-400"
  },
  {
    id: 3,
    title: "Special Moment 3",
    date: "Your Date Here",
    location: "Your Location",
    description: "Describe this beautiful memory with your girlfriend. What made this moment special? How did you feel?",
    imageUrl: "/photos/our-memories/photo3.jpg",
    color: "from-purple-300 to-pink-400"
  },
  {
    id: 4,
    title: "Special Moment 4",
    date: "Your Date Here",
    location: "Your Location",
    description: "Describe this beautiful memory with your girlfriend. What made this moment special? How did you feel?",
    imageUrl: "/photos/our-memories/photo4.jpg",
    color: "from-blue-300 to-purple-400"
  },
  {
    id: 5,
    title: "Special Moment 5",
    date: "Your Date Here",
    location: "Your Location",
    description: "Describe this beautiful memory with your girlfriend. What made this moment special? How did you feel?",
    imageUrl: "/photos/our-memories/photo5.jpg",
    color: "from-cyan-300 to-blue-400"
  },
  {
    id: 6,
    title: "Special Moment 6",
    date: "Your Date Here",
    location: "Your Location",
    description: "Describe this beautiful memory with your girlfriend. What made this moment special? How did you feel?",
    imageUrl: "/photos/our-memories/photo6.jpg",
    color: "from-green-300 to-emerald-400"
  },
  {
    id: 7,
    title: "Special Moment 7",
    date: "Your Date Here",
    location: "Your Location",
    description: "Describe this beautiful memory with your girlfriend. What made this moment special? How did you feel?",
    imageUrl: "/photos/our-memories/photo7.jpg",
    color: "from-rose-300 to-pink-400"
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