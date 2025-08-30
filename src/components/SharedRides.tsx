import { useState } from 'react';
import { Users, DollarSign, Calendar, Clock, CheckCircle } from 'lucide-react';

const SharedRides = () => {
  const [selectedRoute, setSelectedRoute] = useState('dallas-austin');

  const sharedRoutes = {
    'dallas-austin': {
      name: 'Dallas → Austin',
      schedule: ['Friday 6 PM', 'Sunday 6 PM'],
      price: 150,
      duration: '3 hours',
      nextDeparture: 'Friday, Dec 15 at 6:00 PM',
      seatsAvailable: 7
    },
    'dallas-houston': {
      name: 'Dallas → Houston',
      schedule: ['Friday 4 PM', 'Sunday 4 PM'],
      price: 175,
      duration: '4 hours',
      nextDeparture: 'Friday, Dec 15 at 4:00 PM',
      seatsAvailable: 4
    },
    'dallas-san-antonio': {
      name: 'Dallas → San Antonio',
      schedule: ['Saturday 8 AM'],
      price: 200,
      duration: '5 hours',
      nextDeparture: 'Saturday, Dec 16 at 8:00 AM',
      seatsAvailable: 9
    }
  };

  const benefits = [
    {
      icon: DollarSign,
      title: 'Affordable Luxury',
      description: 'Experience premium travel at a fraction of private charter cost'
    },
    {
      icon: Users,
      title: 'Meet Fellow Travelers',
      description: 'Connect with like-minded people heading to the same destination'
    },
    {
      icon: Calendar,
      title: 'Regular Schedule',
      description: 'Reliable departures on popular routes every weekend'
    },
    {
      icon: Clock,
      title: 'No Airport Hassles',
      description: 'Skip TSA lines and arrive refreshed at your destination'
    }
  ];

  return (
    <section id="shared-rides" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Users className="w-16 h-16 text-purple-600 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Shared Luxury Routes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Coming Soon: Join other travelers on popular routes for an affordable luxury experience. 
            Perfect for solo travelers or small groups who want premium comfort without private pricing.
          </p>
        </div>

        {/* Route Selection */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Popular Shared Routes</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(sharedRoutes).map(([key, route]) => (
              <div
                key={key}
                onClick={() => setSelectedRoute(key)}
                className={`bg-white rounded-xl shadow-lg p-6 cursor-pointer transition-all ${
                  selectedRoute === key ? 'ring-4 ring-purple-400 shadow-xl' : 'hover:shadow-xl'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-gray-900">{route.name}</h4>
                  <span className="text-2xl font-bold text-purple-600">${route.price}</span>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{route.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{route.schedule.join(', ')}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    <span>{route.seatsAvailable} seats available</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Route Details */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {sharedRoutes[selectedRoute as keyof typeof sharedRoutes].name} Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                  <span className="font-medium text-gray-700">Next Departure</span>
                  <span className="font-bold text-purple-600">
                    {sharedRoutes[selectedRoute as keyof typeof sharedRoutes].nextDeparture}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">Price per Person</span>
                  <span className="font-bold text-gray-900">
                    ${sharedRoutes[selectedRoute as keyof typeof sharedRoutes].price}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <span className="font-medium text-gray-700">Available Seats</span>
                  <span className="font-bold text-green-600">
                    {sharedRoutes[selectedRoute as keyof typeof sharedRoutes].seatsAvailable} remaining
                  </span>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors">
                Reserve Your Seat
              </button>
            </div>

            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">What's Included</h4>
              <div className="space-y-3">
                {[
                  'Premium captain chair seating',
                  'Complimentary WiFi and entertainment',
                  'Refreshments and snacks',
                  'Professional driver service',
                  'Climate-controlled comfort',
                  'Unlimited personal baggage',
                  'USB charging at every seat'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <benefit.icon className="w-12 h-12 text-yellow-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
              <p className="text-blue-100">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Waitlist CTA */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Join the Waitlist</h3>
          <p className="text-purple-100 mb-6">
            Be the first to know when shared routes launch. Early subscribers get 20% off their first trip.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 p-3 rounded-lg border-0 focus:ring-2 focus:ring-yellow-400"
            />
            <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-6 py-3 rounded-lg font-bold transition-colors">
              Join Waitlist
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SharedRides;