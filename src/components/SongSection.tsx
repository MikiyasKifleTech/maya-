import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Music, Headphones, Film } from 'lucide-react'

interface SongSectionProps {
  onBack?: () => void
}

const SongSection = ({ onBack }: SongSectionProps) => {
  // Audio player state
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [audioCurrentTime, setAudioCurrentTime] = useState(0)
  const [audioDuration, setAudioDuration] = useState(180)
  const [audioVolume, setAudioVolume] = useState(0.7)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Audio player functions
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (audioPlaying) {
      audio.play().catch(error => {
        console.error("Audio playback failed:", error)
        setAudioPlaying(false)
      })
    } else {
      audio.pause()
    }
  }, [audioPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateAudioTime = () => {
      setAudioCurrentTime(audio.currentTime)
      setAudioDuration(audio.duration || 180)
    }

    const handleAudioEnded = () => {
      setAudioPlaying(false)
      setAudioCurrentTime(0)
    }

    const handleAudioLoaded = () => {
      setAudioDuration(audio.duration || 180)
    }

    audio.addEventListener('timeupdate', updateAudioTime)
    audio.addEventListener('ended', handleAudioEnded)
    audio.addEventListener('loadedmetadata', handleAudioLoaded)

    return () => {
      audio.removeEventListener('timeupdate', updateAudioTime)
      audio.removeEventListener('ended', handleAudioEnded)
      audio.removeEventListener('loadedmetadata', handleAudioLoaded)
    }
  }, [])

  const toggleAudioPlay = () => {
    if (audioRef.current) {
      if (audioPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch(error => {
          console.error("Audio playback failed:", error)
        })
      }
      setAudioPlaying(!audioPlaying)
    }
  }

  const handleAudioSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    setAudioCurrentTime(value)
    if (audioRef.current) {
      audioRef.current.currentTime = value
    }
  }

  const handleAudioVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value)
    setAudioVolume(value)
    if (audioRef.current) {
      audioRef.current.volume = value
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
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
            <span className="font-semibold">Back to Memories</span>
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
          MY HEART'S MELODY FOR YOU
        </h1>
        <p className="text-xl text-hello-kitty-brown font-quicksand">
          Songs that speak the love my words cannot express
        </p>
      </motion.div>

      <div className="hello-kitty-panel p-8 md:p-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left side - Audio Player (Akale) - WORKING */}
          <div className="space-y-6">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {/* Audio player header */}
              <div className="flex items-center gap-3 mb-6">
                <Headphones className="w-8 h-8 text-hello-kitty-primary" />
                <h2 className="text-2xl font-bold text-hello-kitty-text font-fredoka">
                  Your Favorite Song: Akale
                </h2>
              </div>
              
              {/* Album cover */}
              <div className="relative mx-auto max-w-xs">
                <div 
                  className="aspect-square rounded-2xl bg-gradient-to-br from-hello-kitty-primary to-pink-400 shadow-2xl overflow-hidden flex items-center justify-center"
                >
                  <Music size={80} className="text-white" />
                </div>
                
                {/* Vinyl record effect */}
                <motion.div
                  animate={{ rotate: audioPlaying ? 360 : 0 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 rounded-full border-8 border-white/30 pointer-events-none"
                ></motion.div>
              </div>

              {/* Audio player controls */}
              <div className="space-y-6 mt-6">
                {/* Progress bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-hello-kitty-brown font-quicksand">
                    <span>{formatTime(audioCurrentTime)}</span>
                    <span>{formatTime(audioDuration)}</span>
                  </div>
                  <div className="relative">
                    <div className="h-2 bg-hello-kitty-light rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-hello-kitty-primary to-pink-400"
                        initial={{ width: '0%' }}
                        animate={{ width: `${(audioCurrentTime / audioDuration) * 100}%` }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max={audioDuration}
                      value={audioCurrentTime}
                      onChange={handleAudioSeek}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Control buttons */}
                <div className="flex items-center justify-center gap-6">
                  <button className="p-3 text-hello-kitty-text hover:text-hello-kitty-primary transition-colors">
                    <SkipBack size={24} />
                  </button>
                  
                  <button
                    onClick={toggleAudioPlay}
                    className="w-16 h-16 bg-gradient-to-r from-hello-kitty-primary to-pink-400 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                  >
                    {audioPlaying ? <Pause size={32} /> : <Play size={32} />}
                  </button>
                  
                  <button className="p-3 text-hello-kitty-text hover:text-hello-kitty-primary transition-colors">
                    <SkipForward size={24} />
                  </button>
                </div>

                {/* Volume control */}
                <div className="flex items-center gap-3 max-w-xs mx-auto">
                  <Volume2 size={20} className="text-hello-kitty-text" />
                  <div className="flex-1 relative">
                    <div className="h-2 bg-hello-kitty-light rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-hello-kitty-primary to-pink-400"
                        style={{ width: `${audioVolume * 100}%` }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={audioVolume}
                      onChange={handleAudioVolume}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <span className="text-sm text-hello-kitty-brown font-quicksand">
                    {Math.round(audioVolume * 100)}%
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right side - Video Instructions (James Arthur) */}
          <div className="space-y-6">
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {/* Video player header */}
              <div className="flex items-center gap-3 mb-6">
                <Film className="w-8 h-8 text-hello-kitty-primary" />
                <h2 className="text-2xl font-bold text-hello-kitty-text font-fredoka">
                  My Promise to You: Falling Like The Stars
                </h2>
              </div>
              
              {/* Working Video Player */}
              <div className="w-full rounded-2xl shadow-2xl bg-gradient-to-br from-hello-kitty-primary to-pink-400 overflow-hidden border-2 border-hello-kitty-border">
                <video
                  className="w-full h-64 md:h-80 lg:h-96 object-contain"
                  controls
                >
                  <source src="/music/james-arthur.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              
              {/* Romantic Message */}
              <div className="bg-gradient-to-r from-pink-50 to-rose-100 p-4 rounded-xl border border-pink-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                    <Heart size={16} className="text-hello-kitty-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-hello-kitty-text font-fredoka">My Heart's Promise</h4>
                    <p className="text-sm text-hello-kitty-brown font-quicksand">
                      Every frame of this video represents a moment I want to share with you. Press play to hear my heart's vow.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Video description */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold text-hello-kitty-text mb-3 font-fredoka">
                  About This Song
                </h3>
                <p className="text-hello-kitty-brown font-quicksand">
                  I chose this song because every lyric echoes my heart's truth - that I will love you more with each passing day, just like stars keep falling from the sky. This song is my promise to always cherish you, to hold you close when you need me, and to build a life with you where every moment feels magical.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Why these songs are special */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 pt-8 border-t border-hello-kitty-border"
        >
          <h3 className="text-2xl font-bold text-hello-kitty-text mb-6 font-fredoka text-center">
            Why These Songs Hold My Heart
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-hello-kitty-light to-white p-6 rounded-2xl border border-hello-kitty-border">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-6 h-6 text-hello-kitty-primary" />
                <h4 className="text-xl font-semibold text-hello-kitty-text font-fredoka">
                  Akale - The Song That Speaks My Heart
                </h4>
              </div>
              <p className="text-hello-kitty-brown font-quicksand">
                I chose this song because it's your favorite - the one that makes you smile and reminds you of home. When I listen to Akale, I hear the melody of your laughter, the rhythm of your heartbeat next to mine, and the harmony of our souls connecting across time and space. This song is my way of saying: "I see you, I understand you, and I love every part of who you are."
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-hello-kitty-light to-white p-6 rounded-2xl border border-hello-kitty-border">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-6 h-6 text-hello-kitty-primary" />
                <h4 className="text-xl font-semibold text-hello-kitty-text font-fredoka">
                  Falling Like The Stars - My Eternal Promise
                </h4>
              </div>
              <p className="text-hello-kitty-brown font-quicksand">
                I chose this song because it captures exactly how my love for you grows every single day - boundless, infinite, and unstoppable. Just like stars keep falling from the heavens, my love for you keeps growing deeper. This is my vow: to love you more today than yesterday, and even more tomorrow than today. You are my universe, and I will spend forever falling in love with you.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-12 text-center pt-8 border-t border-hello-kitty-border"
        >
          <h3 className="text-2xl font-bold text-hello-kitty-text mb-4 font-fredoka">
            Music is the Language of My Heart
          </h3>
          <p className="text-xl text-hello-kitty-brown font-handwriting max-w-2xl mx-auto">
            "These songs are my way of telling you what words alone cannot express - how deeply and completely I love you."
          </p>
          
          {/* Floating musical notes */}
          <div className="mt-8 flex justify-center gap-4">
            {['♪', '♫', '🎵', '🎶', '♪'].map((note, index) => (
              <motion.span
                key={index}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: index * 0.2 }}
                className="text-3xl text-hello-kitty-primary"
              >
                {note}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Final romantic message */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-4 bg-gradient-to-r from-hello-kitty-light to-white p-6 rounded-2xl border border-hello-kitty-border">
          <Heart className="w-8 h-8 text-hello-kitty-primary animate-pulse" />
          <p className="text-xl text-hello-kitty-brown font-fredoka">
            My love for you is eternal - today, tomorrow, and forever 💖
          </p>
          <Heart className="w-8 h-8 text-hello-kitty-primary animate-pulse" />
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-4 w-40 h-40 bg-gradient-to-br from-hello-kitty-primary/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-4 w-40 h-40 bg-gradient-to-tl from-pink-300/10 to-transparent rounded-full blur-3xl"></div>

      {/* Hidden audio element */}
      <audio ref={audioRef} src="/music/our-song.mp3" className="hidden" />
    </div>
  )
}

export default SongSection