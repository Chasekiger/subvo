import { useState } from 'react'

export default function InputScreen({ settings, onSettingsChange, onStartReading }) {
  const [inputText, setInputText] = useState('')
  const [error, setError] = useState('')

  const handleTextChange = (e) => {
    setInputText(e.target.value)
    setError('')
  }

  const handleStartReading = () => {
    if (!inputText.trim()) {
      setError('Please paste or upload some text to begin.')
      return
    }
    onStartReading(inputText, settings)
  }

  const toggleDarkMode = () => {
    const newDarkMode = !settings.darkMode
    onSettingsChange({
      ...settings,
      darkMode: newDarkMode,
      textColor: newDarkMode ? '#ffffff' : '#2c3e50',
      backgroundColor: newDarkMode ? '#1a1a1a' : '#f8f9fa'
    })
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        padding: '40px 24px',
        textAlign: 'center',
        borderBottom: 'none',
        background: 'linear-gradient(135deg, rgba(74, 144, 226, 0.08) 0%, rgba(74, 144, 226, 0.02) 100%)'
      }}>
        <div className="title-bubble">
          <h1 style={{ fontSize: '40px', marginBottom: '4px' }}>SubVo</h1>
        </div>
        <p className="subtitle" style={{ marginTop: '16px' }}>
          Smarter Reading for a Smarter World
        </p>
      </header>

      {/* Main Content */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '48px 24px',
        maxWidth: '600px',
        margin: '0 auto',
        width: '100%'
      }}>
        <div style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}>
          {/* Paste Text Area */}
          <div>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: '600',
              color: 'var(--text-dark)'
            }}>
              Paste Text
            </label>
            <textarea
              value={inputText}
              onChange={handleTextChange}
              placeholder="Paste your text here to get started..."
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid var(--border-grey)',
                borderRadius: '8px',
                fontFamily: 'inherit',
                fontSize: '14px',
                minHeight: '200px',
                resize: 'vertical',
                backgroundColor: settings.darkMode ? '#2a2a2a' : 'white',
                color: settings.darkMode ? '#ffffff' : '#333'
              }}
            />
          </div>


          {/* Error Message */}
          {error && (
            <div style={{
              padding: '12px',
              backgroundColor: '#fee',
              border: '1px solid #fcc',
              borderRadius: '6px',
              color: '#c33',
              fontSize: '13px'
            }}>
              {error}
            </div>
          )}

          {/* Library Section */}
          <div style={{
            padding: '16px',
            backgroundColor: 'rgba(74, 144, 226, 0.08)',
            borderRadius: '8px',
            border: '1px solid var(--border-grey)'
          }}>
            <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>
              📚 Free Text Library
            </h3>
            <p style={{ fontSize: '12px', color: '#666', marginBottom: '12px' }}>
              Browse free books and content, copy the text, and paste it above:
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '8px'
            }}>
              <a
                href="https://www.gutenberg.org"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '10px',
                  backgroundColor: settings.darkMode ? '#333' : 'white',
                  border: '1px solid var(--border-grey)',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  color: 'var(--accent-blue)',
                  fontSize: '12px',
                  fontWeight: '500',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(74, 144, 226, 0.2)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = settings.darkMode ? '#333' : 'white'}
              >
                Project Gutenberg
              </a>
              <a
                href="https://standardebooks.org"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '10px',
                  backgroundColor: settings.darkMode ? '#333' : 'white',
                  border: '1px solid var(--border-grey)',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  color: 'var(--accent-blue)',
                  fontSize: '12px',
                  fontWeight: '500',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(74, 144, 226, 0.2)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = settings.darkMode ? '#333' : 'white'}
              >
                Standard Ebooks
              </a>
              <a
                href="https://openlibrary.org"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '10px',
                  backgroundColor: settings.darkMode ? '#333' : 'white',
                  border: '1px solid var(--border-grey)',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  color: 'var(--accent-blue)',
                  fontSize: '12px',
                  fontWeight: '500',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(74, 144, 226, 0.2)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = settings.darkMode ? '#333' : 'white'}
              >
                Open Library
              </a>
              <a
                href="https://archive.org/details/texts"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '10px',
                  backgroundColor: settings.darkMode ? '#333' : 'white',
                  border: '1px solid var(--border-grey)',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  color: 'var(--accent-blue)',
                  fontSize: '12px',
                  fontWeight: '500',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(74, 144, 226, 0.2)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = settings.darkMode ? '#333' : 'white'}
              >
                Internet Archive
              </a>
            </div>
          </div>

          {/* Settings */}
          <div style={{
            padding: '16px',
            backgroundColor: 'rgba(74, 144, 226, 0.05)',
            borderRadius: '8px',
            border: '1px solid var(--border-grey)'
          }}>
            <h3 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600' }}>
              Quick Settings
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginBottom: '12px'
            }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                  Speed (WPM)
                </label>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="50"
                  value={settings.wpm}
                  onChange={(e) => onSettingsChange({ ...settings, wpm: parseInt(e.target.value) })}
                  style={{ width: '100%' }}
                />
                <span style={{ fontSize: '12px', color: '#666' }}>{settings.wpm} WPM</span>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                  Chunk Size (words)
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={settings.chunkSize}
                  onChange={(e) => onSettingsChange({ ...settings, chunkSize: parseInt(e.target.value) })}
                  style={{ width: '100%' }}
                />
                <span style={{ fontSize: '12px', color: '#666' }}>{settings.chunkSize} word{settings.chunkSize > 1 ? 's' : ''}</span>
              </div>
            </div>

            <button
              onClick={toggleDarkMode}
              style={{
                width: '100%',
                padding: '8px',
                backgroundColor: settings.darkMode ? '#333' : 'white',
                color: settings.darkMode ? 'white' : '#333',
                border: '1px solid var(--border-grey)',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: '500',
                cursor: 'pointer',
                marginBottom: '12px'
              }}
            >
              {settings.darkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button>
          </div>

          {/* Start Button */}
          <button
            onClick={handleStartReading}
            disabled={loading}
            style={{
              padding: '14px 28px',
              backgroundColor: 'var(--accent-blue)',
              color: 'white',
              fontSize: '16px',
              fontWeight: '600',
              borderRadius: '8px',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              transition: 'all 0.2s ease',
              marginTop: '12px'
            }}
            onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = '#3a7bc8')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = 'var(--accent-blue)')}
          >
            {loading ? 'Loading...' : 'Start Reading'}
          </button>
        </div>
      </main>
    </div>
  )
}
