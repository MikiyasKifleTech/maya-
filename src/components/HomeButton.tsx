import { motion } from 'framer-motion'
import { Home, Heart } from 'lucide-react'

interface HomeButtonProps {
  onClick: () => void
}

const HomeButton = ({ onClick }: HomeButtonProps) => {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 hello-kitty-button p-4 flex items-center gap-2 shadow-xl"
    >
      <Home size={24} />
      <span className="hidden sm:inline">Back to Home</span>
      <Heart size={20} className="hidden sm:inline" />
    </motion.button>
  )
}

export default HomeButton