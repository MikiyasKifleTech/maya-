import { motion } from 'framer-motion'
import { Flower2, Heart, Sparkles } from 'lucide-react'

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
          A beautiful bouquet of luxurious 3D pink flowers with heartfelt messages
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
                  
                  {/* Flower center with 3D depth */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-lg">
                    <div className="absolute inset-4 rounded-full bg-gradient-to-br from-yellow-200 to-yellow-400"></div>
                    <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-white/60"></div>
                    <div className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-white/60"></div>
                  </div>
                  
                  {/* Floating petal decorations */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={`petal-${i}`}
                      className="absolute"
                      style={{
                        left: `${15 + (i * 10) % 70}%`,
                        top: `${20 + (i * 8) % 60}%`,
                      }}
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 45, 0]
                      }}
                      transition={{
                        duration: 3 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.2
                      }}
                    >
                      <div className="w-16 h-12 bg-gradient-to-br from-pink-300/80 to-rose-400/80 rounded-full transform rotate-45"></div>
                    </motion.div>
                  ))}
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
              
              {/* Floating hearts around the flower */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={`heart-${i}`}
                  className="absolute"
                  style={{
                    left: `${(i * 30) % 100}%`,
                    top: `${(i * 25) % 100}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    x: [0, Math.sin(i) * 10, 0],
                    scale: [0.8, 1.2, 0.8],
                    rotate: [0, 360, 0]
                  }}
                  transition={{
                    duration: 3 + i * 0.3,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                >
                  <Heart size={20} className="text-pink-400 fill-pink-300/50" />
                </motion.div>
              ))}
              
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
                  "This beautiful 3D flower represents the luxury of my love for you"
                </p>
                <p className="text-sm text-hello-kitty-text mt-2 font-quicksand">
                  Just like this stunning flower, you make every moment special and luxurious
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