import { useState } from 'react'
import InputScreen from './components/InputScreen'
import ReadingScreen from './components/ReadingScreen'

export default function App() {
  const [screen, setScreen] = useState('input') // 'input' or 'reading'
  const [text, setText] = useState('')
  const [settings, setSettings] = useState({
    wpm: 300,
    chunkSize: 1,
    darkMode: false,
    textColor: '#2c3e50',
    backgroundColor: '#f8f9fa'
  })

  const handleStartReading = (inputText, initialSettings) => {
    setText(inputText)
    setSettings(initialSettings)
    setScreen('reading')
  }

  const handleBackToInput = () => {
    setScreen('input')
    setText('')
  }

  return (
    <div style={{
      backgroundColor: settings.backgroundColor,
      color: settings.textColor,
      minHeight: '100vh',
      transition: 'all 0.3s ease'
    }}>
      {screen === 'input' ? (
        <InputScreen
          settings={settings}
          onSettingsChange={setSettings}
          onStartReading={handleStartReading}
        />
      ) : (
        <ReadingScreen
          text={text}
          settings={settings}
          onSettingsChange={setSettings}
          onBack={handleBackToInput}
        />
      )}
    </div>
  )
}
