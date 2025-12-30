import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import HomePage from './pages/HomePage.jsx'
import CarDetailsPage from './pages/CarDetailsPage.jsx'
import BookingPage from './pages/BookingPage.jsx'
import { BookingProvider } from './context/BookingContext.jsx'

function App() {
  return (
    <BookingProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/car/:id" element={<CarDetailsPage />} />
          <Route path="/booking" element={<BookingPage />} />
        </Routes>
      </Router>
    </BookingProvider>
  )
}

export default App