import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Heart, X, Star, Calendar, MapPin, Smile, ChevronLeft, ChevronRight, Download } from 'lucide-react'
import { samplePhotos, PhotoInfo } from '../utils/photoUtils'

interface MemoriesSectionProps {
  onNext: () => void
}

const MemoriesSection = ({ onNext }: MemoriesSectionProps) => {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState<number>(0)

  // Use photos from photoUtils - easy to replace with your real photos
  const memories: PhotoInfo[] = samplePhotos

  const handlePhotoClick = (id: number) => {
    const index = memories.findIndex(m => m.id === id)
    setCurrentPhotoIndex(index)
    setSelectedPhoto(id)
  }

  const handleNextPhoto = () => {
    setCurrentPhotoIndex(prev => (prev + 1) % memories.length)
    setSelectedPhoto(memories[(currentPhotoIndex + 1) % memories.length].id)
  }

  const handlePrevPhoto = () => {
    setCurrentPhotoIndex(prev => (prev - 1 + memories.length) % memories.length)
    setSelectedPhoto(memories[(currentPhotoIndex - 1 + memories.length) % memories.length].id)
  }

  const currentMemory = memories[currentPhotoIndex]

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-hello-kitty-text mb-4 font-fredoka uppercase">
          OUR LITTLE MOMENTS
        </h1>
        <p className="text-xl text-hello-kitty-brown font-quicksand">
          Click on the photos to relive our 7 beautiful memories together
        </p>
      </motion.div>

      {/* Instructions for adding real photos */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8 max-w-3xl mx-auto"
      >
        <div className="bg-gradient-to-r from-hello-kitty-light to-white p-6 rounded-2xl border border-hello-kitty-border">
          <h3 className="text-2xl font-bold text-hello-kitty-text mb-3 font-fredoka flex items-center gap-2">
            <Star className="text-yellow-500" />
            How to Add Your Photos
            <Star className="text-yellow-500" />
          </h3>
          <div className="space-y-3 text-hello-kitty-brown font-quicksand">
            <div className="flex items-start gap-2">
              <div className="w-6 h-6 bg-hello-kitty-primary rounded-full flex items-center justify-center text-white text-sm mt-0.5">1</div>
              <p>Folder created at: <code className="bg-pink-100 px-2 py-1 rounded">d:\maya\public\photos\our-memories\</code></p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-6 h-6 bg-hello-kitty-primary rounded-full flex items-center justify-center text-white text-sm mt-0.5">2</div>
              <p>Your 7 photos are ready in the folder! 🎉 Update their details below.</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-6 h-6 bg-hello-kitty-primary rounded-full flex items-center justify-center text-white text-sm mt-0.5">3</div>
              <p>Update your photo details in: <code className="bg-pink-100 px-2 py-1 rounded">src/utils/photoUtils.ts</code></p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-6 h-6 bg-hello-kitty-primary rounded-full flex items-center justify-center text-white text-sm mt-0.5">4</div>
              <p>Click any photo below to see your images in the new enhanced modal!</p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <p className="text-sm text-yellow-800 font-quicksand">
              💡 <strong>Tip:</strong> The photo modal now has navigation arrows, download button, and split layout!
            </p>
          </div>
        </div>
      </motion.div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ scale: 0, rotate: -5 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.1, type: "spring" }}
            whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handlePhotoClick(memory.id)}
            className="cursor-pointer group"
          >
            {/* Enhanced Polaroid Frame */}
            <div className="polaroid-frame relative overflow-hidden group-hover:shadow-2xl transition-all duration-300">
              {/* Polaroid top margin with decorative tape */}
              <div className="h-8 bg-gradient-to-b from-hello-kitty-light to-white border-b border-hello-kitty-border relative">
                <div className="absolute top-1/2 left-4 transform -translate-y-1/2 w-12 h-3 bg-gradient-to-r from-yellow-300 to-yellow-400 opacity-60 rounded"></div>
                <div className="absolute top-1/2 right-4 transform -translate-y-1/2 w-8 h-3 bg-gradient-to-r from-pink-300 to-rose-400 opacity-60 rounded"></div>
              </div>
              
              {/* Photo area - This is where real photos will go */}
              <div className="p-3 bg-gradient-to-br from-gray-100 to-gray-50 min-h-64 relative overflow-hidden">
                {/* Photo container with real image */}
                <div className="relative h-52 w-full rounded-lg overflow-hidden">
                  {/* Real photo background - replace with your images */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${memory.color || 'from-pink-300 to-rose-400'} flex items-center justify-center`}>
                    {/* This will show your actual photo when imageUrl is set */}
                    {memory.imageUrl && memory.imageUrl !== '' ? (
                      <div className="absolute inset-0">
                        <img 
                          src={memory.imageUrl} 
                          alt={memory.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            // Fallback to gradient if image fails to load
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                      </div>
                    ) : (
                      <Camera size={48} className="text-white/90" />
                    )}
                  </div>
                  
                  {/* Real photo overlay hint */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5 }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full">
                        <Smile size={24} className="text-hello-kitty-primary" />
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Photo frame corners */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-white/50"></div>
                  <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-white/50"></div>
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-white/50"></div>
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-white/50"></div>
                </div>
                
                {/* Hello Kitty stickers */}
                <div className="absolute -top-3 -right-3 transform group-hover:rotate-12 transition-transform duration-300">
                  <div className="relative">
                    <div className="w-14 h-14 bg-white border-2 border-hello-kitty-border rounded-full flex items-center justify-center shadow-lg">
                      {/* Hello Kitty face */}
                      <div className="w-10 h-10 rounded-full bg-white relative">
                        <div className="absolute top-2 left-2 w-2.5 h-2.5 bg-black rounded-full"></div>
                        <div className="absolute top-2 right-2 w-2.5 h-2.5 bg-black rounded-full"></div>
                        <div className="absolute top-4 left-4 w-2 h-2 bg-yellow-400 rounded-full"></div>
                        {/* Bow */}
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-8 h-6 bg-hello-kitty-primary rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Heart sticker */}
                <div className="absolute -bottom-3 -left-3 transform group-hover:-rotate-12 transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-hello-kitty-primary to-pink-400 rounded-full flex items-center justify-center text-white shadow-lg">
                    <Heart size={24} fill="currentColor" />
                  </div>
                </div>
                
                {/* Click hint */}
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/80 backdrop-blur-sm p-1.5 rounded-full">
                    <Smile size={16} className="text-hello-kitty-primary" />
                  </div>
                </div>
              </div>
              
              {/* Polaroid bottom caption with enhanced design */}
              <div className="pt-5 pb-3 px-5 bg-gradient-to-b from-white to-hello-kitty-light">
                <h3 className="text-xl font-bold text-hello-kitty-text mb-2 font-fredoka group-hover:text-hello-kitty-primary transition-colors duration-300">
                  {memory.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-hello-kitty-brown">
                  <div className="flex items-center gap-1.5 bg-hello-kitty-light/50 px-3 py-1 rounded-full">
                    <Calendar size={14} className="text-hello-kitty-primary" />
                    <span className="font-medium">{memory.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-hello-kitty-light/50 px-3 py-1 rounded-full">
                    <MapPin size={14} className="text-hello-kitty-primary" />
                    <span className="font-medium">{memory.location}</span>
                  </div>
                </div>
              </div>
              
              {/* Bottom decorative tape */}
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-24 h-2 bg-gradient-to-r from-yellow-300/40 to-pink-300/40 rounded-t"></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Next button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-16 text-center"
      >
        <button
          onClick={onNext}
          className="hello-kitty-button px-10 py-4 text-xl flex items-center gap-3 mx-auto"
        >
          <Star size={24} />
          Continue to Our Special Song 🎵
          <Star size={24} />
        </button>
        
        <p className="mt-4 text-hello-kitty-brown font-quicksand">
          Each photo holds a piece of my heart 💖
        </p>
      </motion.div>

      {/* Enhanced Photo Detail Modal */}
      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="hello-kitty-panel max-w-4xl w-full max-h-[90vh] overflow-hidden relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-50 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-hello-kitty-text hover:text-hello-kitty-primary hover:bg-white shadow-lg transition-all duration-200"
              >
                <X size={24} />
              </button>

              {/* Download button */}
              <button
                className="absolute top-4 left-4 z-50 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-hello-kitty-text hover:text-hello-kitty-primary hover:bg-white shadow-lg transition-all duration-200"
                onClick={() => alert('Download feature would save the photo')}
              >
                <Download size={20} />
              </button>

              {/* Navigation arrows */}
              <button
                onClick={handlePrevPhoto}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-50 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-hello-kitty-text hover:text-hello-kitty-primary hover:bg-white shadow-lg transition-all duration-200"
              >
                <ChevronLeft size={28} />
              </button>

              <button
                onClick={handleNextPhoto}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-50 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-hello-kitty-text hover:text-hello-kitty-primary hover:bg-white shadow-lg transition-all duration-200"
              >
                <ChevronRight size={28} />
              </button>

              {/* Main content */}
              <div className="flex flex-col lg:flex-row h-full">
                {/* Photo side - Left 60% */}
                <div className="lg:w-3/5 p-6 flex flex-col">
                  {/* Photo container */}
                  <div className="flex-1 relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
                    {/* Real photo display */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${currentMemory.color || 'from-pink-300 to-rose-400'} flex items-center justify-center`}>
                      {/* This will show your actual photo when imageUrl is set */}
                      {currentMemory.imageUrl && currentMemory.imageUrl !== '' ? (
                        <img 
                          src={currentMemory.imageUrl} 
                          alt={currentMemory.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            // Fallback to gradient if image fails to load
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                      ) : (
                        <Camera size={80} className="text-white/80" />
                      )}
                    </div>
                    
                    {/* Photo frame decoration */}
                    <div className="absolute inset-4 border-2 border-white/20 rounded-lg"></div>
                    
                    {/* Corner decorations */}
                    <div className="absolute top-6 left-6">
                      <Heart size={28} className="text-white/40" />
                    </div>
                    <div className="absolute top-6 right-6">
                      <Star size={28} className="text-white/40" />
                    </div>
                    <div className="absolute bottom-6 left-6">
                      <Heart size={28} className="text-white/40" />
                    </div>
                    <div className="absolute bottom-6 right-6">
                      <Star size={28} className="text-white/40" />
                    </div>
                  </div>

                  {/* Photo counter */}
                  <div className="mt-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="text-hello-kitty-text font-bold">{currentPhotoIndex + 1}</span>
                      <span className="text-hello-kitty-brown">/</span>
                      <span className="text-hello-kitty-brown">{memories.length}</span>
                    </div>
                  </div>
                </div>

                {/* Details side - Right 40% */}
                <div className="lg:w-2/5 p-6 lg:p-8 flex flex-col border-l border-hello-kitty-border lg:border-t-0 border-t">
                  <div className="flex-1">
                    {/* Memory title */}
                    <h2 className="text-3xl font-bold text-hello-kitty-text mb-4 font-fredoka">
                      {currentMemory.title}
                    </h2>
                    
                    {/* Date and location badges */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      <div className="flex items-center gap-2 bg-gradient-to-r from-hello-kitty-light to-white px-4 py-2 rounded-full border border-hello-kitty-border">
                        <Calendar size={18} className="text-hello-kitty-primary" />
                        <span className="text-hello-kitty-brown font-quicksand font-medium">
                          {currentMemory.date}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 bg-gradient-to-r from-hello-kitty-light to-white px-4 py-2 rounded-full border border-hello-kitty-border">
                        <MapPin size={18} className="text-hello-kitty-primary" />
                        <span className="text-hello-kitty-brown font-quicksand font-medium">
                          {currentMemory.location}
                        </span>
                      </div>
                    </div>
                    
                    {/* Description */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold text-hello-kitty-text mb-3 font-fredoka flex items-center gap-2">
                        <Heart size={20} className="text-hello-kitty-primary" />
                        Why This Moment is Special
                      </h3>
                      <p className="text-lg text-hello-kitty-brown font-quicksand leading-relaxed bg-gradient-to-r from-hello-kitty-light/30 to-white/30 p-4 rounded-xl">
                        {currentMemory.description}
                      </p>
                    </div>
                    
                    {/* Additional details */}
                    <div className="space-y-4">
                      <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-xl border border-hello-kitty-border">
                        <h4 className="font-semibold text-hello-kitty-text mb-2 font-fredoka">
                          💝 Memory Notes
                        </h4>
                        <ul className="text-hello-kitty-brown font-quicksand space-y-1">
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-hello-kitty-primary rounded-full"></div>
                            <span>One of my favorite memories</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-hello-kitty-primary rounded-full"></div>
                            <span>Makes me smile every time</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-hello-kitty-primary rounded-full"></div>
                            <span>Will cherish forever</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom message */}
                  <div className="pt-6 mt-6 border-t border-hello-kitty-border">
                    <p className="text-center text-hello-kitty-text font-handwriting text-xl">
                      "This memory lives forever in my heart" 💖
                    </p>
                  </div>
                </div>
              </div>

              {/* Hello Kitty sticker in modal */}
              <div className="absolute -bottom-4 -right-4">
                <div className="w-20 h-20 bg-white border-2 border-hello-kitty-border rounded-full flex items-center justify-center shadow-xl">
                  <div className="w-14 h-14 rounded-full bg-white relative">
                    <div className="absolute top-3 left-3 w-3 h-3 bg-black rounded-full"></div>
                    <div className="absolute top-3 right-3 w-3 h-3 bg-black rounded-full"></div>
                    <div className="absolute top-5 left-5 w-2 h-2 bg-yellow-400 rounded-full"></div>
                    {/* Bow */}
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-10 h-8 bg-hello-kitty-primary rounded-full"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative elements */}
      <div className="absolute top-20 left-4 w-32 h-32 bg-gradient-to-br from-hello-kitty-primary/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-4 w-32 h-32 bg-gradient-to-tl from-pink-300/10 to-transparent rounded-full blur-3xl"></div>
    </div>
  )
}

export default MemoriesSection