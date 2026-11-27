import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

interface WelcomeScreenProps {
  onStart: () => void
}

const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, type: "spring" }}
      className="hello-kitty-panel max-w-2xl w-full mx-auto p-8 md:p-12"
    >
      {/* Hello Kitty character */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          {/* Hello Kitty face */}
          <div className="w-40 h-40 rounded-full bg-white border-4 border-hello-kitty-border mx-auto relative">
            {/* Left ear */}
            <div className="absolute -top-6 -left-4 w-12 h-12 bg-white border-4 border-hello-kitty-border rounded-full"></div>
            {/* Right ear */}
            <div className="absolute -top-6 -right-4 w-12 h-12 bg-white border-4 border-hello-kitty-border rounded-full"></div>
            {/* Bow */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
              <div className="relative">
                <div className="w-16 h-12 bg-hello-kitty-primary rounded-full"></div>
                <div className="absolute top-1 left-2 w-12 h-10 bg-pink-300 rounded-full"></div>
              </div>
            </div>
            {/* Eyes */}
            <div className="absolute top-12 left-10 w-6 h-6 bg-black rounded-full"></div>
            <div className="absolute top-12 right-10 w-6 h-6 bg-black rounded-full"></div>
            {/* Nose */}
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full"></div>
            {/* Whiskers */}
            <div className="absolute top-16 left-4 w-8 h-1 bg-black"></div>
            <div className="absolute top-16 right-4 w-8 h-1 bg-black"></div>
            <div className="absolute top-20 left-2 w-6 h-1 bg-black rotate-12"></div>
            <div className="absolute top-20 right-2 w-6 h-1 bg-black -rotate-12"></div>
          </div>
          
          {/* Decorative hearts */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-4 -left-4 text-hello-kitty-primary"
          >
            <Heart size={32} fill="currentColor" />
          </motion.div>
          <motion.div
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -top-4 -right-4 text-hello-kitty-primary"
          >
            <Heart size={32} fill="currentColor" />
          </motion.div>
        </div>
      </div>

      {/* Main heading */}
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-5xl md:text-6xl font-bold text-center mb-6 font-fredoka uppercase"
        style={{
          color: '#C96F8D',
          WebkitTextStroke: '2px #F4A0BC',
          textShadow: '3px 3px 0px rgba(244, 160, 188, 0.3)'
        }}
      >
        HELLO MY LOVE!
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-2xl md:text-3xl text-center mb-10 text-hello-kitty-brown font-quicksand font-semibold"
      >
        Do you want to see your gifts?
      </motion.p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-md mx-auto">
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="hello-kitty-button px-10 py-5 text-xl md:text-2xl flex items-center justify-center gap-3"
        >
          <Heart size={28} />
          YES PLEASE
        </motion.button>

        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            // Playful interaction for NO THANKS
            const button = document.querySelector('.no-thanks-button')
            if (button) {
              button.classList.add('animate-bounce')
              setTimeout(() => {
                button.classList.remove('animate-bounce')
              }, 1000)
            }
          }}
          className="hello-kitty-outline-button px-10 py-5 text-xl md:text-2xl no-thanks-button"
        >
          NO THANKS
        </motion.button>
      </div>

      {/* Decorative elements */}
      <div className="mt-12 flex justify-center gap-4">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            className="text-hello-kitty-primary"
          >
            <Heart size={24} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Additional decorative elements */}
      <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-hello-kitty-primary/20 rounded-full blur-xl"></div>
      <div className="absolute -top-4 -right-4 w-20 h-20 bg-pink-300/20 rounded-full blur-xl"></div>
    </motion.div>
  )
}

export default WelcomeScreen