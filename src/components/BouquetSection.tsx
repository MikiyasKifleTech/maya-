import { motion } from 'framer-motion'
import { Flower2, Heart, Sparkles } from 'lucide-react'

interface BouquetSectionProps {
  onNext: () => void
  onBack?: () => void
}

const BouquetSection = ({ onNext, onBack }: BouquetSectionProps) => {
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

        {/* Beautiful 3D Flower Bouquet in the center */}
        <div className="relative">
          <motion.div
            initial={{ scale: 0, rotateY: 180 }}
            animate={{ scale: 1, rotateY: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="relative"
          >
            {/* Luxurious 3D Flower Image */}
            <div className="relative w-96 h-96 mx-auto">
              {/* Main 3D flower container */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, 0, -5, 0]
                }}
                transition={{ 
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" }
                }}
                className="relative w-full h-full"
              >
                {/* Flower background with 3D effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-200 via-rose-300 to-pink-400 shadow-2xl">
                  {/* 3D flower petals effect */}
                  <div className="absolute inset-8 rounded-2xl bg-gradient-to-tr from-pink-100 to-rose-200 shadow-inner"></div>
                  <div className="absolute inset-16 rounded-xl bg-gradient-to-br from-rose-100 to-pink-300"></div>
                  
                  {/* Enhanced 3D flower center with depth effect */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 shadow-2xl">
                    <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-yellow-200 via-yellow-300 to-yellow-500"></div>
                    <div className="absolute inset-12 rounded-full bg-gradient-to-br from-yellow-100 to-yellow-400"></div>
                    
                    {/* 3D pistil details */}
                    <div className="absolute top-4 left-4 w-6 h-6 rounded-full bg-white/70"></div>
                    <div className="absolute bottom-4 right-4 w-6 h-6 rounded-full bg-white/70"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-amber-800"></div>
                    
                    {/* Shimmer effect */}
                    <motion.div
                      animate={{ opacity: [0.3, 0.8, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-white/30 to-transparent"
                    ></motion.div>
                  </div>
                  
                  {/* Multi-layered 3D petals with depth */}
                  {[...Array(16)].map((_, i) => {
                    const angle = (i * 22.5) * (Math.PI / 180);
                    const radius = 80;
                    const x = 50 + Math.cos(angle) * radius;
                    const y = 50 + Math.sin(angle) * radius;
                    
                    return (
                      <motion.div
                        key={`petal-${i}`}
                        className="absolute"
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          transform: `translate(-50%, -50%) rotate(${angle * (180/Math.PI)}deg)`,
                          zIndex: i % 3
                        }}
                        animate={{
                          scale: [1, 1.15, 1],
                          rotate: [0, 10, 0],
                          y: [0, -5, 0]
                        }}
                        transition={{
                          duration: 2.5 + i * 0.2,
                          repeat: Infinity,
                          delay: i * 0.1
                        }}
                      >
                        <div className={`w-${16 + (i % 4) * 4} h-${12 + (i % 3) * 3} bg-gradient-to-br 
                          ${i % 3 === 0 ? 'from-pink-300/90 to-rose-500/90' : 
                            i % 3 === 1 ? 'from-rose-300/90 to-pink-500/90' : 
                            'from-pink-400/90 to-rose-400/90'} 
                          rounded-full transform`}>
                          {/* Petal details */}
                          <div className="absolute inset-1 bg-gradient-to-br from-white/30 to-transparent rounded-full"></div>
                          <div className="absolute top-1 left-2 w-2 h-2 rounded-full bg-white/50"></div>
                        </div>
                      </motion.div>
                    );
                  })}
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
              
              {/* Sparkle effects */}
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
                  "Each petal of this flower carries a promise - to love you forever, to cherish you always"
                </p>
                <p className="text-sm text-hello-kitty-text mt-2 font-quicksand">
                  Like this rose that never wilts, my love for you is eternal and ever-blooming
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