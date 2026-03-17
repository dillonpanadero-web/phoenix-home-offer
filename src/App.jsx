import { useState } from 'react'
import LandingPage from './components/LandingPage'
import ThankYou from './components/ThankYou'
import './App.css'

function App() {
  const [submitted, setSubmitted] = useState(false)
  const [leadData, setLeadData] = useState(null)

  const handleSubmit = (data) => {
    setLeadData(data)
    setSubmitted(true)
  }

  return submitted ? (
    <ThankYou name={leadData?.name} />
  ) : (
    <LandingPage onSubmit={handleSubmit} />
  )
}

export default App
