import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { BookingProvider } from '@/context/BookingContext'
import HomePage from '@/pages/HomePage'
import CarDetailsPage from '@/pages/CarDetailsPage'
import BookingPage from '@/pages/BookingPage'

function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/car/:id" element={<CarDetailsPage />} />
          <Route path="/booking" element={<BookingPage />} />
        </Routes>
      </BrowserRouter>
    </BookingProvider>
  )
}

export default App