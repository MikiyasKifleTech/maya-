import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Heart, Music, Camera, Star, X, Sparkles } from 'lucide-react'

interface SurpriseGiftsProps {
  onNext: () => void
  onBack?: () => void
}

const SurpriseGifts = ({ onNext, onBack }: SurpriseGiftsProps) => {
  const [openedGifts, setOpenedGifts] = useState<number[]>([])
  const [selectedGift, setSelectedGift] = useState<number | null>(null)

  const gifts = [
    {
      id: 1,
      title: "My Heart's Letter",
      description: "Every word I write for you comes straight from my heart",
      icon: <Heart className="w-12 h-12" />,
      color: "from-red-300 to-pink-300",
      specialMessage: "This letter holds all the feelings I can't say out loud. Each sentence represents how much you mean to me. Reading your smile is my favorite story."
    },
    {
      id: 2,
      title: "Our Melody",
      description: "Songs that play in my heart whenever I think of you",
      icon: <Music className="w-12 h-12" />,
      color: "from-purple-300 to-pink-300",
      specialMessage: "Every note in these songs reminds me of our beautiful moments together. Like music, our love has its own rhythm and harmony that makes my world complete."
    },
    {
      id: 3,
      title: "Memory Treasures",
      description: "Precious moments frozen in time, each one a treasure",
      icon: <Camera className="w-12 h-12" />,
      color: "from-blue-300 to-purple-300",
      specialMessage: "These photos capture more than just images - they hold the laughter, the glances, the silent understanding between us. Every moment with you feels like a precious gift I want to preserve forever."
    },
    {
      id: 4,
      title: "Our Tomorrows",
      description: "All the beautiful adventures waiting for us",
      icon: <Star className="w-12 h-12" />,
      color: "from-yellow-300 to-orange-300",
      specialMessage: "Planning our future together is my favorite dream. Every sunrise we'll watch, every journey we'll take - they all represent how much you mean to me. With you, every tomorrow is a gift I can't wait to unwrap."
    }
  ]

  const handleGiftClick = (id: number) => {
    if (!openedGifts.includes(id)) {
      setOpenedGifts([...openedGifts, id])
    }
    setSelectedGift(id)
  }

  const handleCloseGift = () => {
    setSelectedGift(null)
    
    // If all gifts are opened, automatically proceed to next section after delay
    if (openedGifts.length === 4) {
      setTimeout(() => {
        onNext()
      }, 2000)
    }
  }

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
            <span className="font-semibold">Back to Welcome</span>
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
          SURPRISE GIFTS FOR YOU!
        </h1>
        <p className="text-xl text-hello-kitty-brown font-quicksand">
          Tap to reveal your surprise gifts...
        </p>
      </motion.div>

      {/* Gift Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {gifts.map((gift, index) => {
          const isOpened = openedGifts.includes(gift.id)
          
          return (
            <motion.div
              key={gift.id}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.1, type: "spring" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleGiftClick(gift.id)}
              className="relative cursor-pointer"
            >
              {/* Gift Card */}
              <div className={`hello-kitty-panel p-6 h-64 flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300 ${isOpened ? 'opacity-80' : ''}`}>
                {/* Gift box decoration */}
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-300 to-rose-400 rounded-lg transform rotate-12"></div>
                  <div className="absolute top-2 left-2 w-8 h-8 bg-pink-200 rounded-md"></div>
                </div>
                
                <div className="absolute bottom-4 right-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-rose-300 to-pink-400 rounded-full"></div>
                </div>
                
                {/* Gift content */}
                <div className="text-center z-10">
                  <div className="mb-4">
                    {isOpened ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className={`p-4 rounded-full bg-gradient-to-br ${gift.color} inline-block`}
                      >
                        {gift.icon}
                      </motion.div>
                    ) : (
                      <div className="p-4 rounded-full bg-gradient-to-br from-hello-kitty-primary to-pink-400 inline-block">
                        <Gift className="w-12 h-12 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-hello-kitty-text mb-2 font-fredoka">
                    {gift.title}
                  </h3>
                  
                  {isOpened ? (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-hello-kitty-brown font-quicksand"
                    >
                      {gift.description}
                    </motion.p>
                  ) : (
                    <p className="text-hello-kitty-text font-quicksand font-medium">
                      A precious gift waiting for you 💝
                    </p>
                  )}
                </div>
                
                {/* Ribbon */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
                  <div className="w-16 h-8 bg-gradient-to-r from-red-400 to-pink-400 rounded-t-lg"></div>
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-gradient-to-r from-red-400 to-pink-400 rounded-full"></div>
                  </div>
                </div>
                
                {/* Sparkles when opened */}
                {isOpened && (
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(10)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-yellow-300"
                        style={{
                          left: `${(i * 10) % 100}%`,
                          top: `${(i * 10) % 100}%`
                        }}
                        initial={{ scale: 0, opacity: 1 }}
                        animate={{ scale: 1, opacity: 0 }}
                        transition={{ duration: 1 }}
                      >
                        <Sparkles size={20} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Opened indicator */}
              {isOpened && (
                <div className="absolute -top-2 -right-2 bg-green-400 text-white rounded-full w-8 h-8 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <Heart size={16} fill="white" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Progress indicator */}
      <div className="mt-12 max-w-md mx-auto">
        <div className="flex items-center justify-between mb-4">
          <span className="text-hello-kitty-brown font-quicksand">
            Gifts opened: {openedGifts.length}/4
          </span>
          {openedGifts.length === 4 && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-green-600 font-semibold flex items-center gap-2"
            >
              <Heart className="w-5 h-5" fill="currentColor" />
              All gifts revealed! Each one represents how much you mean to me 💝
              <Heart className="w-5 h-5" fill="currentColor" />
            </motion.span>
          )}
        </div>
        <div className="h-3 bg-hello-kitty-light rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-hello-kitty-primary to-pink-400"
            initial={{ width: '0%' }}
            animate={{ width: `${(openedGifts.length / 4) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        
        {openedGifts.length === 4 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <button
              onClick={onNext}
              className="hello-kitty-button px-8 py-4 text-lg flex items-center gap-2 mx-auto"
            >
              <Heart size={20} fill="white" />
              Continue to Your Beautiful Bouquet 💐
              <Heart size={20} fill="white" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Gift Detail Modal */}
      <AnimatePresence>
        {selectedGift !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={handleCloseGift}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="hello-kitty-panel max-w-md w-full p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleCloseGift}
                className="absolute top-4 right-4 text-hello-kitty-text hover:text-hello-kitty-primary"
              >
                <X size={24} />
              </button>
              
              {(() => {
                const gift = gifts.find(g => g.id === selectedGift)
                if (!gift) return null
                
                return (
                  <div className="text-center">
                    <div className={`p-6 rounded-full bg-gradient-to-br ${gift.color} inline-block mb-6`}>
                      {gift.icon}
                    </div>
                    
                    <h3 className="text-3xl font-bold text-hello-kitty-text mb-4 font-fredoka">
                      {gift.title}
                    </h3>
                    
                    <p className="text-lg text-hello-kitty-brown mb-6 font-quicksand">
                      {gift.description}
                    </p>
                    
                    <div className="bg-gradient-to-r from-hello-kitty-light to-white p-6 rounded-2xl border border-hello-kitty-border">
                      <h4 className="text-xl font-semibold text-hello-kitty-text mb-3 font-fredoka flex items-center gap-2">
                        <Heart size={20} className="text-hello-kitty-primary" />
                        From My Heart
                        <Heart size={20} className="text-hello-kitty-primary" />
                      </h4>
                      <p className="text-hello-kitty-brown font-quicksand italic leading-relaxed">
                        {gift.specialMessage}
                      </p>
                      <div className="mt-4 pt-4 border-t border-hello-kitty-border/30">
                        <p className="text-sm text-hello-kitty-text font-quicksand">
                          💝 This gift represents how much you mean to me. Every moment with you feels like a precious gift.
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SurpriseGifts