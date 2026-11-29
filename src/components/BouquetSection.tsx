import { motion } from 'framer-motion'
import { Flower2, Heart, Sparkles } from 'lucide-react'

interface BouquetSectionProps {
  onNext: () => void
  onBack?: () => void
}

const BouquetSection = ({ onNext, onBack }: BouquetSectionProps) => {
  // IMPORTANT: To use your own rose image, replace the Unsplash URL below with your image URL
  // or save your rose image as: public/photos/rose.jpg and change the URL to '/photos/rose.jpg'
  const roseImageUrl = 'https://images.unsplash.com/photo-1559561739-1d1348b4c71e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80';
  
  const romanticMessages = [
    "Your beauty is a garden I want to walk through forever",
    "With every beat, my heart whispers your name like a sacred prayer",
    "In your eyes, I found the universe I want to spend eternity exploring",
    "You are the melody that turns my silence into a symphony of love",
    "I promise to love you more with each sunrise than I did the night before",
    "Your soul speaks to mine in a language only our hearts understand",
    "Every moment with you is a precious flower in the bouquet of my life",
    "You are my forever, my always, and my everything wrapped in one beautiful soul"
  ]

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back button - only show if onBack is provided */}
      {onBack && (
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="mb-6"
        >
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-hello-kitty-light to-white border border-hello-kitty-border text-hello-kitty-brown hover:text-hello-kitty-primary hover:shadow-md transition-all duration-300 font-quicksand hover:scale-105"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
            <span className="font-semibold">Back to Gifts</span>
          </button>
        </motion.div>
      )}

      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-hello-kitty-text mb-4 font-fredoka uppercase">
          MY ETERNAL BOUQUET FOR YOU
        </h1>
        <p className="text-xl text-hello-kitty-brown font-quicksand">
          A breathtaking 3D garden of roses that bloom with my endless love for you
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
        {/* Left side messages */}
        <div className="space-y-6 max-w-md">
          {romanticMessages.slice(0, 4).map((message, index) => (
            <motion.div
              key={index}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 10, scale: 1.02 }}
              className="message-card transform -rotate-2 hover:rotate-0 transition-all duration-300"
            >
              <div className="flex items-start gap-3">
                <Heart className="w-6 h-6 text-hello-kitty-primary flex-shrink-0 mt-1" />
                <p className="text-lg text-hello-kitty-brown font-handwriting">
                  {message}
                </p>
              </div>
              <div className="mt-2 flex justify-end">
                <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-hello-kitty-primary"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Real Romantic Rose Bouquet in the center */}
        <div className="relative">
          <motion.div
            initial={{ scale: 0, rotateY: 180 }}
            animate={{ scale: 1, rotateY: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="relative"
          >
            {/* Beautiful Real Rose Image */}
            <div className="relative w-96 h-96 mx-auto">
              {/* Animated real rose image */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 2, 0, -2, 0]
                }}
                transition={{ 
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" }
                }}
                className="relative w-full h-full"
              >
                {/* Real rose image with fallback */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-pink-200 via-rose-300 to-pink-400">
                  {/* Real rose image - using a beautiful public domain rose image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('${roseImageUrl}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    {/* Overlay for better text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent"></div>
                    
                    {/* If image fails to load, show beautiful gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-300 via-rose-400 to-red-300 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center p-8">
                        <Heart className="w-16 h-16 text-white mx-auto mb-4" />
                        <p className="text-white text-xl font-handwriting">
                          This rose represents my eternal love for you
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Glass vase effect */}
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-40 h-24">
                  <div className="w-full h-full bg-gradient-to-b from-blue-100/40 to-blue-200/30 rounded-2xl border-2 border-white/30 backdrop-blur-sm">
                    {/* Water level */}
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-blue-200/50 to-blue-300/30 rounded-b-2xl">
                      {/* Water reflection */}
                      <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-white/40 to-transparent"></div>
                      {/* Water waves */}
                      <motion.div
                        animate={{ x: [0, 20, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute top-2 left-4 w-8 h-2 bg-white/30 rounded-full"
                      ></motion.div>
                      <motion.div
                        animate={{ x: [0, -15, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                        className="absolute top-4 right-6 w-6 h-2 bg-white/30 rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                  
                  {/* Vase stem */}
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-6 h-8 bg-gradient-to-b from-emerald-600 to-emerald-800 rounded-t-lg"></div>
                </div>
              </motion.div>
              
              {/* Floating romantic elements */}
              {[...Array(12)].map((_, i) => {
                const types = ['heart', 'note', 'sparkle'];
                const type = types[i % 3];
                
                return (
                  <motion.div
                    key={`romantic-${i}`}
                    className="absolute"
                    style={{
                      left: `${(i * 25) % 100}%`,
                      top: `${(i * 20) % 100}%`,
                    }}
                    animate={{
                      y: [0, -25, 0],
                      x: [0, Math.sin(i) * 15, 0],
                      scale: [0.7, 1.3, 0.7],
                      rotate: type === 'note' ? [0, 180, 360] : [0, 360, 0]
                    }}
                    transition={{
                      duration: 4 + i * 0.4,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                  >
                    {type === 'heart' && (
                      <Heart size={22} className="text-hello-kitty-primary fill-pink-300/60" />
                    )}
                    {type === 'note' && (
                      <div className="text-2xl text-yellow-400">♪</div>
                    )}
                    {type === 'sparkle' && (
                      <Sparkles size={16} className="text-yellow-300" />
                    )}
                  </motion.div>
                );
              })}
              
              {/* Sparkle effects on the rose */}
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={`sparkle-${i}`}
                  className="absolute"
                  style={{
                    left: `${(i * 5) % 100}%`,
                    top: `${(i * 5) % 100}%`,
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    rotate: [0, 180, 360],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.1
                  }}
                >
                  <Sparkles size={12} className="text-yellow-300" />
                </motion.div>
              ))}
            </div>
            
            {/* Floating rose petals */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={`float-petal-${i}`}
                  className="absolute"
                  style={{
                    left: `${(i * 7) % 100}%`,
                    top: '-10%'
                  }}
                  animate={{
                    y: ['0vh', '100vh'],
                    x: [0, Math.sin(i) * 50],
                    rotate: [0, 180, 360],
                    scale: [1, 0.8, 1]
                  }}
                  transition={{
                    duration: 6 + i,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.3
                  }}
                >
                  <div className="w-8 h-10 bg-gradient-to-br from-pink-300/70 to-rose-400/70 rounded-full transform rotate-45"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Bouquet decorative text */}
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-hello-kitty-light to-white p-6 rounded-2xl border border-hello-kitty-border shadow-lg">
              <Heart className="w-8 h-8 text-hello-kitty-primary animate-pulse" />
              <div>
                <p className="text-xl text-hello-kitty-brown font-handwriting">
                  "Like this perfect rose, my love for you is real, beautiful, and everlasting"
                </p>
                <p className="text-sm text-hello-kitty-text mt-2 font-quicksand">
                  Every petal represents a promise to cherish you, to adore you, to love you forever
                </p>
              </div>
              <Heart className="w-8 h-8 text-hello-kitty-primary animate-pulse" />
            </div>
          </div>
        </div>

        {/* Right side messages */}
        <div className="space-y-6 max-w-md">
          {romanticMessages.slice(4).map((message, index) => (
            <motion.div
              key={index}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: -10, scale: 1.02 }}
              className="message-card transform rotate-2 hover:rotate-0 transition-all duration-300"
            >
              <div className="flex items-start gap-3">
                <Heart className="w-6 h-6 text-hello-kitty-primary flex-shrink-0 mt-1" />
                <p className="text-lg text-hello-kitty-brown font-handwriting">
                  {message}
                </p>
              </div>
              <div className="mt-2 flex justify-start">
                <div className="w-8 h-0.5 bg-gradient-to-r from-hello-kitty-primary to-transparent"></div>
              </div>
            </motion.div>
          ))}
        </div>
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
          <Flower2 size={24} />
          Continue to Our Memories 📸
          <Flower2 size={24} />
        </button>
        
        <p className="mt-4 text-hello-kitty-brown font-quicksand">
          Just like these eternal roses that never fade, my love for you will bloom forever in the garden of our hearts
        </p>
      </motion.div>

      {/* Decorative corner elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-hello-kitty-primary/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-pink-300/10 to-transparent rounded-full blur-3xl"></div>
    </div>
  )
}

export default BouquetSection