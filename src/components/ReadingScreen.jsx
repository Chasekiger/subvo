import { useState, useEffect } from 'react'
import { splitTextIntoChunks } from '../utils/textProcessor'

export default function ReadingScreen({ text, settings, onSettingsChange, onBack }) {
  const [chunks, setChunks] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  // Keyboard controls: spacebar to play/pause, arrow keys to navigate
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === 'Space') {
        e.preventDefault()
        setIsPlaying((prev) => !prev)
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault()
        setCurrentIndex((prev) => Math.max(0, prev - 10))
      } else if (e.code === 'ArrowRight') {
        e.preventDefault()
        setCurrentIndex((prev) => Math.min(chunks.length - 1, prev + 10))
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [chunks.length])

  // Initialize chunks
  useEffect(() => {
    const newChunks = splitTextIntoChunks(text, settings.chunkSize)
    setChunks(newChunks)
  }, [text, settings.chunkSize])

  // Auto-advance chunks when playing
  useEffect(() => {
    if (!isPlaying || chunks.length === 0) return

    let intervalId

    const advanceChunk = (index) => {
      if (index >= chunks.length - 1) {
        setIsPlaying(false)
        return
      }

      // Calculate base delay
      let delay = (60000 / settings.wpm) * settings.chunkSize

      // Add 0.5s pause if chunk contains sentence punctuation (period, exclamation, question mark)
      const currentChunk = chunks[index]
      if (currentChunk && /[.!?]/.test(currentChunk)) {
        delay += 500
      }

      // Schedule next advance
      intervalId = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1)
      }, delay)
    }

    advanceChunk(currentIndex)

    return () => clearTimeout(intervalId)
  }, [isPlaying, settings.wpm, settings.chunkSize, chunks, currentIndex])

  // Update progress bar
  useEffect(() => {
    if (chunks.length <= 1) return
    setProgress((currentIndex / (chunks.length - 1)) * 100)
  }, [currentIndex, chunks.length])

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setIsPlaying(false)
  }

  const handleBack = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1))
  }

  const handleForward = () => {
    setCurrentIndex((prev) => Math.min(chunks.length - 1, prev + 1))
  }

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    setCurrentIndex(Math.floor(percent * (chunks.length - 1)))
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        padding: '20px 24px',
        borderBottom: '1px solid var(--border-grey)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'linear-gradient(135deg, rgba(74, 144, 226, 0.05) 0%, rgba(74, 144, 226, 0.01) 100%)'
      }}>
        <h1 style={{ fontSize: '22px', fontWeight: '700', background: 'linear-gradient(135deg, var(--accent-blue) 0%, #2c7fd9 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>SubVo</h1>
        <button
          onClick={onBack}
          style={{
            padding: '8px 16px',
            backgroundColor: 'transparent',
            color: 'var(--accent-blue)',
            border: '1px solid var(--border-grey)',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          ← Back
        </button>
      </header>

      {/* Main Reading Area */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px 24px',
        textAlign: 'center',
        position: 'relative'
      }}>
        {chunks.length > 0 ? (
          <>
            {/* Focal Point Guide Line - centered on text */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 'calc(50% - 60px)',
                transform: 'translateX(-50%)',
                width: '1px',
                height: '80px',
                backgroundColor: 'rgba(74, 144, 226, 0.25)',
                pointerEvents: 'none'
              }}
            />

            {/* Current Chunk */}
            <div
              style={{
                fontSize: '56px',
                fontWeight: '700',
                lineHeight: '1.2',
                maxWidth: '600px',
                minHeight: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '40px',
                background: 'linear-gradient(135deg, var(--accent-blue) 0%, #2c7fd9 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                position: 'relative',
                zIndex: 1
              }}
            >
              {chunks[currentIndex] || 'Ready'}
            </div>

            {/* Progress Info */}
            <div style={{
              fontSize: '14px',
              color: '#999',
              marginBottom: '24px'
            }}>
              {currentIndex + 1} / {chunks.length} chunks
            </div>

            {/* Progress Bar */}
            <div
              onClick={handleProgressClick}
              style={{
                width: '100%',
                maxWidth: '500px',
                height: '6px',
                backgroundColor: 'var(--border-grey)',
                borderRadius: '3px',
                marginBottom: '40px',
                cursor: 'pointer',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              <div
                style={{
                  height: '100%',
                  backgroundColor: 'var(--accent-blue)',
                  width: `${progress}%`,
                  transition: 'width 0.1s ease'
                }}
              />
            </div>
          </>
        ) : (
          <p style={{ color: '#999' }}>Loading text...</p>
        )}
      </main>

      {/* Controls */}
      <div style={{
        padding: '24px',
        borderTop: '1px solid var(--border-grey)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        {/* Playback Controls */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          alignItems: 'center'
        }}>
          <button
            onClick={handleRestart}
            style={{
              padding: '10px 16px',
              backgroundColor: 'var(--grey-300)',
              color: '#333',
              border: '1px solid var(--border-grey)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            ⟲ Restart
          </button>

          <button
            onClick={handleBack}
            style={{
              padding: '10px 16px',
              backgroundColor: 'var(--grey-300)',
              color: '#333',
              border: '1px solid var(--border-grey)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            ← Back
          </button>

          <button
            onClick={handlePlayPause}
            style={{
              padding: '12px 28px',
              backgroundColor: 'var(--accent-blue)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '600',
              minWidth: '120px'
            }}
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>

          <button
            onClick={handleForward}
            style={{
              padding: '10px 16px',
              backgroundColor: 'var(--grey-300)',
              color: '#333',
              border: '1px solid var(--border-grey)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            Forward →
          </button>

          <button
            onClick={onBack}
            style={{
              padding: '10px 16px',
              backgroundColor: 'var(--grey-300)',
              color: '#333',
              border: '1px solid var(--border-grey)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            Menu
          </button>
        </div>

        {/* Settings Controls */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
          maxWidth: '600px',
          margin: '0 auto',
          width: '100%'
        }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
              Speed: {settings.wpm} WPM
            </label>
            <input
              type="range"
              min="100"
              max="1000"
              step="50"
              value={settings.wpm}
              onChange={(e) => onSettingsChange({
                ...settings,
                wpm: parseInt(e.target.value)
              })}
              style={{ width: '100%' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
              Chunk Size: {settings.chunkSize} word{settings.chunkSize > 1 ? 's' : ''}
            </label>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={settings.chunkSize}
              onChange={(e) => {
                const newSize = parseInt(e.target.value)
                onSettingsChange({ ...settings, chunkSize: newSize })
              }}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        {/* Dark Mode Toggle */}
        <div style={{
          maxWidth: '600px',
          margin: '0 auto',
          width: '100%'
        }}>
          <button
            onClick={() => {
              const newDarkMode = !settings.darkMode
              onSettingsChange({
                ...settings,
                darkMode: newDarkMode,
                textColor: newDarkMode ? '#ffffff' : '#2c3e50',
                backgroundColor: newDarkMode ? '#1a1a1a' : '#f8f9fa'
              })
            }}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: settings.darkMode ? '#333' : 'white',
              color: settings.darkMode ? 'white' : '#333',
              border: '1px solid var(--border-grey)',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            {settings.darkMode ? '🌙 Dark Mode On' : '☀️ Light Mode On'}
          </button>
        </div>
      </div>
    </div>
  )
}
