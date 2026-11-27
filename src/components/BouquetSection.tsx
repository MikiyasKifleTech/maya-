import { motion } from 'framer-motion'
import { Flower2, Heart, Sparkles, Ribbon } from 'lucide-react'

interface BouquetSectionProps {
  onNext: () => void
}

const BouquetSection = ({ onNext }: BouquetSectionProps) => {
  const romanticMessages = [
    "Every day with you is a blessing",
    "Your smile lights up my world",
    "I cherish every moment we share",
    "You make my heart skip a beat",
    "I love you more than words can say",
    "You are my greatest adventure",
    "My love for you grows stronger every day",
    "You complete me in every way"
  ]

  // Create realistic roses with layered petals
  const createRose = (id: number, color: string, size: number, x: number, y: number, rotation: number) => {
    const roseColors = {
      pink: {
        outer: "#FFB6C1", // Light pink
        middle: "#FFC0CB", // Pink
        inner: "#FF69B4", // Hot pink
        center: "#FFD700"  // Gold/yellow
      },
      blush: {
        outer: "#FFE4E1", // Misty rose
        middle: "#FFDAB9", // Peach puff
        inner: "#FFB6C1", // Light pink
        center: "#FFD700"  // Gold/yellow
      },
      white: {
        outer: "#FFFFFF", // White
        middle: "#FFF8F8", // Snow white
        inner: "#FFFAFA", // Floral white
        center: "#FFE4B5"  // Moccasin (light yellow)
      }
    }

    const colors = roseColors[color as keyof typeof roseColors] || roseColors.pink
    
    return (
      <motion.div
        key={id}
        initial={{ y: 100, opacity: 0, scale: 0 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ 
          delay: 0.3 + (id * 0.1), 
          type: "spring",
          stiffness: 100,
          damping: 10
        }}
        className="absolute"
        style={{
          left: `${x}%`,
          bottom: `${y}%`,
          transform: `rotate(${rotation}deg)`,
          zIndex: id
        }}
      >
        {/* Rose stem */}
        <div className="relative">
          {/* Stem */}
          <div className="w-1 h-32 bg-gradient-to-b from-emerald-500 to-emerald-700 mx-auto"></div>
          
          {/* Leaves */}
          <motion.div
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-1/3 left-2"
          >
            <div className="w-8 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full transform -rotate-45"></div>
            <div className="absolute top-1 left-1 w-6 h-10 bg-gradient-to-br from-emerald-300 to-emerald-500 rounded-full"></div>
          </motion.div>
          
          <motion.div
            animate={{ rotate: [5, -5, 5] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            className="absolute top-2/3 right-2"
          >
            <div className="w-8 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full transform rotate-45"></div>
            <div className="absolute top-1 right-1 w-6 h-10 bg-gradient-to-br from-emerald-300 to-emerald-500 rounded-full"></div>
          </motion.div>
        </div>

        {/* Rose flower - layered petals for realistic 3D effect */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ rotate: [0, 5, 0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="relative"
            style={{ width: `${size}px`, height: `${size}px` }}
          >
            {/* Outer petals layer 1 (largest) */}
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-full h-full rounded-full"
                style={{ backgroundColor: colors.outer, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}></div>
            </div>
            
            {/* Outer petals layer 2 (medium) */}
            <div className="absolute inset-2">
              <div className="absolute top-1 left-1 w-4/5 h-4/5 rounded-full"
                style={{ backgroundColor: colors.middle, boxShadow: '0 3px 8px rgba(0,0,0,0.08)' }}></div>
            </div>
            
            {/* Inner petals layer */}
            <div className="absolute inset-4">
              <div className="absolute top-2 left-2 w-3/5 h-3/5 rounded-full"
                style={{ backgroundColor: colors.inner, boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}></div>
            </div>
            
            {/* Center of rose */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-8 h-8 rounded-full"
                style={{ backgroundColor: colors.center, boxShadow: '0 2px 8px rgba(255,215,0,0.3)' }}></div>
              <div className="absolute top-1 left-1 w-6 h-6 rounded-full bg-yellow-300"></div>
            </div>
            
            {/* Additional petal details */}
            <div className="absolute -top-1 left-1/4 w-6 h-8 rounded-full"
              style={{ backgroundColor: colors.outer, transform: 'rotate(45deg)' }}></div>
            <div className="absolute -top-1 right-1/4 w-6 h-8 rounded-full"
              style={{ backgroundColor: colors.outer, transform: 'rotate(-45deg)' }}></div>
          </motion.div>
        </div>
      </motion.div>
    )
  }

  // Rose positions for the bouquet (9 roses arranged beautifully)
  const roses = [
    { id: 1, color: 'pink', size: 60, x: 40, y: 30, rotation: 0 },     // Center large
    { id: 2, color: 'blush', size: 55, x: 35, y: 35, rotation: 15 },   // Left middle
    { id: 3, color: 'white', size: 50, x: 45, y: 35, rotation: -15 },  // Right middle
    { id: 4, color: 'pink', size: 48, x: 30, y: 40, rotation: 30 },    // Left bottom
    { id: 5, color: 'blush', size: 52, x: 50, y: 40, rotation: -30 },  // Right bottom
    { id: 6, color: 'white', size: 45, x: 25, y: 45, rotation: 45 },   // Far left
    { id: 7, color: 'pink', size: 47, x: 55, y: 45, rotation: -45 },   // Far right
    { id: 8, color: 'blush', size: 42, x: 40, y: 50, rotation: 60 },   // Bottom center
    { id: 9, color: 'white', size: 44, x: 35, y: 20, rotation: -20 },  // Top left accent
  ]

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-hello-kitty-text mb-4 font-fredoka uppercase">
          BOUQUET FOR YOU
        </h1>
        <p className="text-xl text-hello-kitty-brown font-quicksand">
          A beautiful bouquet of roses with heartfelt messages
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

        {/* Beautiful Rose Bouquet in the center */}
        <div className="relative">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="relative"
          >
            {/* Bouquet wrapper - soft pink wrapping paper */}
            <div className="relative">
              {/* Wrapping paper base */}
              <div className="w-64 h-72 mx-auto bg-gradient-to-b from-pink-50 to-rose-100 rounded-3xl border-2 border-hello-kitty-border shadow-2xl">
                {/* Wrapping paper pattern - subtle polka dots */}
                <div className="absolute inset-0 opacity-10">
                  {[...Array(30)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-3 h-3 bg-pink-400 rounded-full"
                      style={{
                        left: `${(i * 15) % 100}%`,
                        top: `${(i * 12) % 100}%`
                      }}
                    ></div>
                  ))}
                </div>
                
                {/* Ribbon around bouquet */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="relative">
                    {/* Ribbon bow */}
                    <div className="flex items-center justify-center">
                      <div className="w-24 h-16 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full relative">
                        <div className="absolute top-2 left-2 w-20 h-12 bg-gradient-to-r from-pink-300 to-rose-400 rounded-full"></div>
                        {/* Ribbon tails */}
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-4 h-16 bg-gradient-to-b from-rose-400 to-pink-500"></div>
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-4 h-16 bg-gradient-to-b from-rose-400 to-pink-500 rotate-12"></div>
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-4 h-16 bg-gradient-to-b from-rose-400 to-pink-500 -rotate-12"></div>
                      </div>
                    </div>
                    
                    {/* Ribbon icon decoration */}
                    <div className="absolute -top-2 -right-2">
                      <Ribbon className="w-8 h-8 text-pink-400" />
                    </div>
                  </div>
                </div>
                
                {/* Water in vase */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-blue-100/40 to-blue-200/30 rounded-b-3xl">
                  {/* Water reflection effect */}
                  <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-white/30 to-transparent"></div>
                </div>
              </div>
              
              {/* Create the beautiful rose bouquet */}
              <div className="absolute inset-0">
                {roses.map(rose => createRose(rose.id, rose.color, rose.size, rose.x, rose.y, rose.rotation))}
              </div>
              
              {/* Additional decorative flowers and filler */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Baby's breath (small white flowers) */}
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={`baby-${i}`}
                    className="absolute"
                    style={{
                      left: `${20 + (i * 4) % 60}%`,
                      bottom: `${20 + (i * 3) % 60}%`,
                    }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2 + i * 0.2, repeat: Infinity }}
                  >
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                    <div className="absolute top-1 left-1 w-1 h-1 bg-white/80 rounded-full"></div>
                  </motion.div>
                ))}
                
                {/* Small decorative leaves */}
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={`leaf-${i}`}
                    className="absolute"
                    style={{
                      left: `${15 + (i * 6) % 70}%`,
                      bottom: `${15 + (i * 5) % 70}%`,
                    }}
                    animate={{ rotate: [0, 10, 0, -10, 0] }}
                    transition={{ duration: 4 + i * 0.3, repeat: Infinity }}
                  >
                    <div className="w-6 h-4 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transform rotate-45"></div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Floating petals animation */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(25)].map((_, i) => (
                <motion.div
                  key={`petal-${i}`}
                  className="absolute"
                  style={{
                    left: `${(i * 4) % 100}%`,
                    top: '-10%'
                  }}
                  animate={{
                    y: ['0vh', '100vh'],
                    x: [0, Math.sin(i) * 100],
                    rotate: [0, 180, 360],
                    scale: [1, 0.8, 1]
                  }}
                  transition={{
                    duration: 8 + i,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.2
                  }}
                >
                  {/* Rose petal shape */}
                  <div className="w-6 h-8 bg-gradient-to-br from-pink-200/60 to-rose-300/60 rounded-full transform rotate-45"></div>
                </motion.div>
              ))}
            </div>
            
            {/* Sparkles effect */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={`sparkle-${i}`}
                  className="absolute"
                  style={{
                    left: `${(i * 7) % 100}%`,
                    top: `${(i * 6) % 100}%`
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    rotate: [0, 180, 360],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                >
                  <Sparkles size={16} className="text-yellow-300" />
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
                  "Each rose represents a beautiful memory with you"
                </p>
                <p className="text-sm text-hello-kitty-text mt-2 font-quicksand">
                  9 roses for 9 special moments I'll cherish forever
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
          Just like these roses, my love for you grows more beautiful every day
        </p>
      </motion.div>

      {/* Decorative corner elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-hello-kitty-primary/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-pink-300/10 to-transparent rounded-full blur-3xl"></div>
    </div>
  )
}

export default BouquetSection