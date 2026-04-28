import { useState, useEffect } from 'react'
import goblinImg from './assets/goblin_shadow_60px.png'

function App() {
  const [temperature, setTemperature] = useState(null)

  const [display, setDisplay] = useState('0')
  const [firstOperand, setFirstOperand] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitingForSecond, setWaitingForSecond] = useState(false)

  useEffect(() => {
    fetch(import.meta.env.VITE_WEATHER_API_URL)
      .then(res => res.json())
      .then(data => setTemperature(data.current_weather.temperature))
      .catch(() => setTemperature('N/A'))
  }, [])

  function handleDigit(digit) {
    if (waitingForSecond) {
      setDisplay(String(digit))
      setWaitingForSecond(false)
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit)
    }
  }

  function handleOperator(op) {
    const current = parseFloat(display)
    if (firstOperand !== null && !waitingForSecond) {
      const result = calculate(firstOperand, current, operator)
      setDisplay(String(result))
      setFirstOperand(result)
    } else {
      setFirstOperand(current)
    }
    setOperator(op)
    setWaitingForSecond(true)
  }

  function calculate(a, b, op) {
    switch (op) {
      case '+': return a + b
      case '-': return a - b
      case '*': return a * b
      case '/': return b !== 0 ? a / b : 'Error'
    }
  }

  function handleEquals() {
    if (operator === null || waitingForSecond) return
    const current = parseFloat(display)
    const result = calculate(firstOperand, current, operator)
    setDisplay(String(result))
    setFirstOperand(null)
    setOperator(null)
    setWaitingForSecond(false)
  }

  function handleClear() {
    setDisplay('0')
    setFirstOperand(null)
    setOperator(null)
    setWaitingForSecond(false)
  }

  function handleDecimal() {
    if (waitingForSecond) {
      setDisplay('0.')
      setWaitingForSecond(false)
      return
    }
    if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  return (
    <div className="gc-calculator">
      <div className="gc-weather">
        Current temperature in Mannheim: {temperature !== null ? `${temperature} °C` : '…'}
      </div>
      <div className="gc-display">
        <span className="gc-operator">{operator ?? ''}</span>
        <span className="gc-value">{display}</span>
      </div>
      <div className="gc-buttons">
        <button className="gc-btn gc-span2 gc-clear" onClick={handleClear}>
          <img src={goblinImg} alt="C" className="gc-goblin" />
        </button>
        <button className="gc-btn gc-op" onClick={() => handleOperator('*')}>×</button>
        <button className="gc-btn gc-op" onClick={() => handleOperator('/')}>÷</button>

        <button className="gc-btn" onClick={() => handleDigit(7)}>7</button>
        <button className="gc-btn" onClick={() => handleDigit(8)}>8</button>
        <button className="gc-btn" onClick={() => handleDigit(9)}>9</button>
        <button className="gc-btn gc-op" onClick={() => handleOperator('-')}>−</button>

        <button className="gc-btn" onClick={() => handleDigit(4)}>4</button>
        <button className="gc-btn" onClick={() => handleDigit(5)}>5</button>
        <button className="gc-btn" onClick={() => handleDigit(6)}>6</button>
        <button className="gc-btn gc-op" onClick={() => handleOperator('+')}>+</button>

        <button className="gc-btn" onClick={() => handleDigit(1)}>1</button>
        <button className="gc-btn" onClick={() => handleDigit(2)}>2</button>
        <button className="gc-btn" onClick={() => handleDigit(3)}>3</button>
        <button className="gc-btn gc-eq gc-tall" onClick={handleEquals}>=</button>

        <button className="gc-btn gc-span2" onClick={() => handleDigit(0)}>0</button>
        <button className="gc-btn" onClick={handleDecimal}>.</button>
      </div>
    </div>
  )
}

export default App
