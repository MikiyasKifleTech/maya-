import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Music, Video } from 'lucide-react'

const SongSection = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(180) // 3 minutes in seconds
  const [volume, setVolume] = useState(0.7)
  const [isVideoMode, setIsVideoMode] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Get current media element (audio or video)
  const getMediaElement = () => {
    return isVideoMode ? videoRef.current : audioRef.current
  }

  // Handle real media playback
  useEffect(() => {
    const mediaElement = getMediaElement()
    if (mediaElement) {
      if (isPlaying) {
        mediaElement.play().catch(error => {
          console.error("Playback failed:", error)
          setIsPlaying(false)
        })
      } else {
        mediaElement.pause()
      }
    }
  }, [isPlaying, isVideoMode])

  // Update current time as media plays
  useEffect(() => {
    const audio = audioRef.current
    const video = videoRef.current
    const mediaElement = isVideoMode ? video : audio
    
    if (!mediaElement) return

    const updateTime = () => {
      setCurrentTime(mediaElement.currentTime)
      setDuration(mediaElement.duration || 180)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
    }

    const handleLoadedMetadata = () => {
      setDuration(mediaElement.duration || 180)
    }

    mediaElement.addEventListener('timeupdate', updateTime)
    mediaElement.addEventListener('ended', handleEnded)
    mediaElement.addEventListener('loadedmetadata', handleLoadedMetadata)

    return () => {
      mediaElement.removeEventListener('timeupdate', updateTime)
      mediaElement.removeEventListener('ended', handleEnded)
      mediaElement.removeEventListener('loadedmetadata', handleLoadedMetadata)
    }
  }, [isVideoMode])

  const togglePlay = () => {
    const mediaElement = getMediaElement()
    if (mediaElement) {
      if (isPlaying) {
        mediaElement.pause()
      } else {
        mediaElement.play().catch(error => {
          console.error("Playback failed:", error)
        })
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMediaMode = () => {
    if (isPlaying) {
      const currentMedia = getMediaElement()
      if (currentMedia) {
        currentMedia.pause()
      }
      setIsPlaying(false)
    }
    setIsVideoMode(!isVideoMode)
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    setCurrentTime(value)
    const mediaElement = getMediaElement()
    if (mediaElement) {
      mediaElement.currentTime = value
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value)
    setVolume(value)
    const mediaElement = getMediaElement()
    if (mediaElement) {
      mediaElement.volume = value
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-hello-kitty-text mb-4 font-fredoka uppercase">
          OUR SPECIAL SONG: AKALE
        </h1>
        <p className="text-xl text-hello-kitty-brown font-quicksand">
          A melody that perfectly captures how I feel about you
        </p>
      </motion.div>

      <div className="hello-kitty-panel p-8 md:p-12 max-w-4xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left side - Why this song is ours */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-hello-kitty-text mb-6 font-fredoka flex items-center gap-3">
                <Heart className="text-hello-kitty-primary" />
                Why This Song Is Ours
                <Heart className="text-hello-kitty-primary" />
              </h2>
              
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-hello-kitty-light to-white p-6 rounded-2xl border border-hello-kitty-border">
                  <p className="text-lg text-hello-kitty-brown font-quicksand leading-relaxed">
                    This song captures the essence of our relationship. Every time I hear it, I'm reminded of:
                  </p>
                </div>
                
                <div className="space-y-3">
                  {[
                    "The way you make me feel loved and cherished",
                    "Our beautiful moments together",
                    "The future we're building",
                    "The happiness you bring to my life"
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-hello-kitty-primary to-pink-400 rounded-full flex items-center justify-center">
                        <Heart size={16} className="text-white" />
                      </div>
                      <span className="text-hello-kitty-brown font-quicksand">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
                

              </div>
            </motion.div>
          </div>

          {/* Right side - Music player */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-8"
            >
              {/* Media player area */}
              <div className="relative mx-auto max-w-xs">
                <div className="relative">
                  {/* Media container - shows album cover or video */}
                  <div 
                    className="aspect-square rounded-2xl bg-cover bg-center shadow-2xl overflow-hidden"
                    style={{ 
                      backgroundImage: !isVideoMode ? 'url("/music/album-cover.jpg")' : 'none',
                      backgroundColor: isVideoMode ? '#000' : 'transparent'
                    }}
                  >
                    {/* Video player (hidden when not in video mode) */}
                    {isVideoMode && (
                      <video
                        ref={videoRef}
                        className="w-full h-full object-cover"
                        src="/music/our-song.mp4"
                        poster="/music/album-cover.jpg"
                        onClick={togglePlay}
                      />
                    )}
                    
                    {/* Gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    
                    {/* Fallback icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      {isVideoMode ? (
                        <Video size={80} className="text-white/30" />
                      ) : (
                        <Music size={80} className="text-white/30" />
                      )}
                    </div>
                    
                    {/* Decorative elements */}
                    <div className="absolute top-4 left-4 w-12 h-12 bg-white/20 rounded-full"></div>
                    <div className="absolute bottom-4 right-4 w-16 h-16 bg-white/20 rounded-full"></div>
                  </div>
                  
                  {/* Vinyl record effect (only for audio mode) */}
                  {!isVideoMode && (
                    <motion.div
                      animate={{ rotate: isPlaying ? 360 : 0 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-4 rounded-full border-8 border-white/30 pointer-events-none"
                    ></motion.div>
                  )}
                  
                  {/* Hello Kitty sticker */}
                  <div className="absolute -top-4 -right-4">
                    <div className="w-16 h-16 bg-white border-2 border-hello-kitty-border rounded-full flex items-center justify-center shadow-lg">
                      <div className="w-12 h-12 rounded-full bg-white relative">
                        <div className="absolute top-2 left-2 w-3 h-3 bg-black rounded-full"></div>
                        <div className="absolute top-2 right-2 w-3 h-3 bg-black rounded-full"></div>
                        <div className="absolute top-4 left-4 w-2 h-2 bg-yellow-400 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Media mode toggle button */}
                  <button
                    onClick={toggleMediaMode}
                    className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-hello-kitty-primary to-pink-400 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all z-10"
                  >
                    {isVideoMode ? <Music size={24} /> : <Video size={24} />}
                  </button>
                </div>
                
                {/* Now playing text */}
                <div className="mt-6 text-center">
                  <h3 className="text-2xl font-bold text-hello-kitty-text font-fredoka">
                    Akale
                  </h3>
                  <p className="text-hello-kitty-brown font-quicksand">
                    Artist: Ephrem Tamiru
                  </p>
                  <p className="text-hello-kitty-text font-quicksand mt-2">
                    {isVideoMode ? 'Music Video' : 'Album: Beautiful Memories'}
                  </p>
                  <p className="text-sm text-hello-kitty-brown mt-1">
                    {isVideoMode ? 'Click the video to play/pause' : 'Click the audio toggle to switch to video'}
                  </p>
                </div>
              </div>

              {/* Music player controls */}
              <div className="space-y-6">
                {/* Progress bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-hello-kitty-brown font-quicksand">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                  <div className="relative">
                    <div className="h-2 bg-hello-kitty-light rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-hello-kitty-primary to-pink-400"
                        initial={{ width: '0%' }}
                        animate={{ width: `${(currentTime / duration) * 100}%` }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max={duration}
                      value={currentTime}
                      onChange={handleSeek}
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
                    onClick={togglePlay}
                    className="w-16 h-16 bg-gradient-to-r from-hello-kitty-primary to-pink-400 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                  >
                    {isPlaying ? <Pause size={32} /> : <Play size={32} />}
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
                        style={{ width: `${volume * 100}%` }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <span className="text-sm text-hello-kitty-brown font-quicksand">
                    {Math.round(volume * 100)}%
                  </span>
                </div>

                {/* Playback status */}
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-hello-kitty-light to-white px-4 py-2 rounded-full">
                    <div className={`w-3 h-3 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-hello-kitty-text'}`}></div>
                    <span className="text-hello-kitty-brown font-quicksand">
                      {isPlaying ? 'Now Playing' : 'Paused'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Song info */}
              <div className="bg-gradient-to-r from-hello-kitty-light to-white p-6 rounded-2xl border border-hello-kitty-border">
                <h4 className="text-xl font-semibold text-hello-kitty-text mb-3 font-fredoka">
                  About This Song
                </h4>
                <p className="text-hello-kitty-brown font-quicksand">
                  <strong>Akale</strong> by Ephrem Tamiru feels like a love story written in melody. Every time it plays, my heart finds its way back to you. It reminds me that some people don't just enter our lives; they become our favorite part of it. And if I could dedicate one song to the feeling you give me, it would always be this one. Because somehow, every beautiful note reminds me of you. ❤️
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center pt-8 border-t border-hello-kitty-border"
        >
          <h3 className="text-2xl font-bold text-hello-kitty-text mb-4 font-fredoka">
            Every Note Reminds Me of You
          </h3>
          <p className="text-xl text-hello-kitty-brown font-handwriting max-w-2xl mx-auto">
            "Just like this melody, my love for you will continue playing forever in my heart."
          </p>
          
          {/* Floating musical notes */}
          <div className="mt-8 flex justify-center gap-4">
            {['♪', '♫', '♬', '♪', '♫'].map((note, index) => (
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

      {/* Final decorative elements */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-4 bg-gradient-to-r from-hello-kitty-light to-white p-6 rounded-2xl border border-hello-kitty-border">
          <Heart className="w-8 h-8 text-hello-kitty-primary animate-pulse" />
          <p className="text-xl text-hello-kitty-brown font-fredoka">
            Thank you for visiting this special website made with love 💖
          </p>
          <Heart className="w-8 h-8 text-hello-kitty-primary animate-pulse" />
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-4 w-40 h-40 bg-gradient-to-br from-hello-kitty-primary/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-4 w-40 h-40 bg-gradient-to-tl from-pink-300/10 to-transparent rounded-full blur-3xl"></div>

      {/* Hidden media elements for reference */}
      <audio ref={audioRef} src="/music/our-song.mp3" className="hidden" />
      <video ref={videoRef} src="/music/our-song.mp4" className="hidden" />
    </div>
  )
}

export default SongSection