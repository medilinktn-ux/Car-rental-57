import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Search, Car, Calendar, Users, MapPin, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  const [cars, setCars] = useState([])
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')

  useEffect(() => {
    const fetchCars = async () => {
      const mockCars = [
        {
          id: 1,
          name: 'Toyota Camry',
          type: 'Sedan',
          price: 45,
          rating: 4.8,
          image: '/car1.jpg',
          seats: 5,
          transmission: 'Automatic',
          fuel: 'Hybrid'
        },
        {
          id: 2,
          name: 'Honda CR-V',
          type: 'SUV',
          price: 55,
          rating: 4.7,
          image: '/car2.jpg',
          seats: 7,
          transmission: 'Automatic',
          fuel: 'Gas'
        },
        {
          id: 3,
          name: 'Ford Mustang',
          type: 'Sports',
          price: 85,
          rating: 4.9,
          image: '/car3.jpg',
          seats: 4,
          transmission: 'Manual',
          fuel: 'Gas'
        }
      ]
      setCars(mockCars)
    }
    fetchCars()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold mb-6">Find Your Perfect Ride</h1>
            <p className="text-xl mb-8 opacity-90">Book reliable cars at great prices, wherever you go</p>
            
            {/* Search Form */}
            <div className="bg-white rounded-lg shadow-xl p-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-gray-700 mb-2 block">Pick-up Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Enter city or airport"
                      className="pl-10"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-gray-700 mb-2 block">Check-in Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      type="date"
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-gray-700 mb-2 block">Check-out Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      type="date"
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
              <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700">
                <Search className="mr-2 h-4 w-4" />
                Search Cars
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Car className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
              <p className="text-gray-600">Choose from economy to luxury cars</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Flexible Booking</h3>
              <p className="text-gray-600">Book instantly with free cancellation</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock customer assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Car Listings */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Available Cars</h2>
            <Input
              type="text"
              placeholder="Search cars..."
              className="max-w-xs"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => (
              <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="h-48 bg-gray-200 flex items-center justify-center">
                    <Car className="h-24 w-24 text-gray-400" />
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl">{car.name}</CardTitle>
                    <Badge variant="secondary">{car.type}</Badge>
                  </div>
                  <div className="flex items-center mb-2">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm text-gray-600">{car.rating}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mb-4">
                    <span>{car.seats} seats</span>
                    <span>{car.transmission}</span>
                    <span>{car.fuel}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-2xl font-bold">${car.price}</span>
                      <span className="text-gray-600">/day</span>
                    </div>
                    <Link to={`/cars/${car.id}`}>
                      <Button>View Details</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage