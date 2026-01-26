import { useState } from 'react'
import './style.css'
import '@fontsource/roboto/300.css'
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';

function App() {
  const [screen, setScreen] = useState('welcome');
  const [scores, setScores] = useState({
    Anna: 0,
    Bogi: 0,
    David: 0,
    Kleo: 0,
    Laura: 0,
    Levente: 0,
    Pisti: 0,
    Sami: 0,
    Tiszi: 0,
  });

  return (
    <>
      {screen === 'welcome' && (
        <WelcomeScreen onStart={() => setScreen('quiz')} />
      )}

      {screen === 'quiz' && (
        <QuizScreen 
          scores={scores}
          setScores={setScores}
          onComplete={() => setScreen('results')}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen 
          scores={scores}
          onRestart={() => {
            setScores({ 
              Anna: 0,
              Bogi: 0,
              David: 0,
              Kleo: 0,
              Laura: 0,
              Levente: 0,
              Pisti: 0,
              Sami: 0,
              Tiszi: 0, 
            });
            setScreen('welcome');
          }}
        />
      )}
    </>
  )
}

export default App
