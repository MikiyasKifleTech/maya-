import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WelcomeScreen from './components/WelcomeScreen'
import SurpriseGifts from './components/SurpriseGifts'
import BouquetSection from './components/BouquetSection'
import MemoriesSection from './components/MemoriesSection'
import SongSection from './components/SongSection'
import HomeButton from './components/HomeButton'

function App() {
  const [currentSection, setCurrentSection] = useState<'welcome' | 'gifts' | 'bouquet' | 'memories' | 'song'>('welcome')

  // Load fonts
  useEffect(() => {
    // Add custom fonts
    const link = document.createElement('link')
    link.href = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Quicksand:wght@300;400;500;600;700&family=Dancing+Script:wght@400;500;600;700&display=swap'
    link.rel = 'stylesheet'
    document.head.appendChild(link)

    // Set CSS variables
    const style = document.createElement('style')
    style.innerHTML = `
      :root {
        --hello-kitty-pink: #F8A9C5;
        --content-pink: #FFE5EB;
        --primary-pink: #F4A0BC;
        --border-pink: #C96F8D;
        --text-pink: #C96F8D;
        --text-brown: #8B4513;
      }
    `
    document.head.appendChild(style)
  }, [])

  const handleStart = () => {
    setCurrentSection('gifts')
  }

  const handleBackToWelcome = () => {
    setCurrentSection('welcome')
  }

  const handleNextSection = (section: 'bouquet' | 'memories' | 'song') => {
    setCurrentSection(section)
  }

  return (
    <div className="min-h-screen bg-hello-kitty-pink relative overflow-hidden">
      {/* Hello Kitty background pattern */}
      <div className="absolute inset-0 bg-repeat opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg%3E%3Ccircle cx='100' cy='50' r='25' fill='%23F4A0BC'/%3E%3Ccircle cx='100' cy='100' r='45' fill='white'/%3E%3Cpath d='M85,85 Q100,75 115,85' stroke='%23F4A0BC' stroke-width='5' fill='none'/%3E%3Ccircle cx='80' cy='85' r='3' fill='black'/%3E%3Ccircle cx='120' cy='85' r='3' fill='black'/%3E%3Cpath d='M80,140 Q100,155 120,140' stroke='%23F4A0BC' stroke-width='4' fill='none'/%3E%3Ccircle cx='100' cy='160' r='8' fill='%23F4A0BC'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px'
        }}
      />

      <AnimatePresence mode="wait">
        {currentSection === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center p-4"
          >
            <WelcomeScreen onStart={handleStart} />
          </motion.div>
        )}

        {currentSection === 'gifts' && (
          <motion.div
            key="gifts"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen py-8 px-4"
          >
            <SurpriseGifts 
              onNext={() => handleNextSection('bouquet')} 
              onBack={() => setCurrentSection('welcome')} 
            />
          </motion.div>
        )}

        {currentSection === 'bouquet' && (
          <motion.div
            key="bouquet"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen py-8 px-4"
          >
            <BouquetSection 
              onNext={() => handleNextSection('memories')} 
              onBack={() => setCurrentSection('gifts')} 
            />
          </motion.div>
        )}

        {currentSection === 'memories' && (
          <motion.div
            key="memories"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen py-8 px-4"
          >
            <MemoriesSection 
              onNext={() => handleNextSection('song')} 
              onBack={() => setCurrentSection('bouquet')} 
            />
          </motion.div>
        )}

        {currentSection === 'song' && (
          <motion.div
            key="song"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen py-8 px-4"
          >
            <SongSection onBack={() => setCurrentSection('memories')} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Home button on all sections except welcome */}
      {currentSection !== 'welcome' && (
        <HomeButton onClick={handleBackToWelcome} />
      )}

      {/* Floating hearts animation */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300"
            style={{
              left: `${(i * 5) % 100}%`,
              top: '-10%'
            }}
            animate={{
              y: ['0vh', '100vh'],
              x: [0, Math.sin(i) * 50],
              rotate: [0, 360]
            }}
            transition={{
              duration: 10 + i,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default App