import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Fuel, Users, Gauge, Settings } from 'lucide-react';

const CarCard = ({ car, onSelect }) => {
  const {
    id,
    name,
    model,
    year,
    images,
    pricePerDay,
    fuelType,
    transmission,
    seats,
    engine,
    availability,
    features,
  } = car;

  return (
    <Card className="w-full max-w-sm mx-auto hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-0">
        <img
          src={images[0]}
          alt={`${name} ${model}`}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg font-semibold">
              {name} {model}
            </CardTitle>
            <CardDescription className="text-sm text-gray-500">
              {year} • {fuelType}
            </CardDescription>
          </div>
          <Badge variant={availability ? 'default' : 'secondary'}>
            {availability ? 'Available' : 'Unavailable'}
          </Badge>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{seats} seats</span>
          </div>
          <div className="flex items-center gap-1">
            <Settings className="w-4 h-4" />
            <span>{transmission}</span>
          </div>
          <div className="flex items-center gap-1">
            <Gauge className="w-4 h-4" />
            <span>{engine}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold">${pricePerDay}</span>
            <span className="text-sm text-gray-500"> /day</span>
          </div>
          <Button
            onClick={() => onSelect(car)}
            disabled={!availability}
            className={availability ? '' : 'cursor-not-allowed'}
          >
            {availability ? 'Book Now' : 'Unavailable'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CarCard;