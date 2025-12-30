import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { BookingContext } from '../context/BookingContext.jsx'

const CarDetailsPage = () => {
  const { id } = useParams()
  const { booking, setBooking } = useContext(BookingContext)

  // Dummy data; replace with real fetch if needed
  const cars = [
    { id: 1, name: 'Tesla Model 3', price: 99 },
    { id: 2, name: 'BMW i4', price: 129 },
    { id: 3, name: 'Audi e-tron', price: 149 }
  ]

  const car = cars.find(c => c.id === parseInt(id))

  if (!car) return <div className="p-8">Car not found</div>

  const handleBookNow = () => {
    setBooking({ ...booking, car })
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">{car.name}</h1>
      <p className="mb-4">${car.price}/day</p>
      <button
        onClick={handleBookNow}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Book Now
      </button>
    </div>
  )
}

export default CarDetailsPage