import { useState } from 'react';
import { MapPin, Clock, Router as Route, Calculator } from 'lucide-react';

const RoutePlanner = () => {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [stops, setStops] = useState(['']);
  const [routeCalculated, setRouteCalculated] = useState(false);

  const popularPickups = [
    'DFW Airport',
    'Love Field Airport',
    'Downtown Dallas',
    'Plano',
    'Frisco',
    'Arlington',
    'Fort Worth',
    'Irving'
  ];

  const addStop = () => {
    if (stops.length < 3) {
      setStops([...stops, '']);
    }
  };

  const removeStop = (index: number) => {
    setStops(stops.filter((_, i) => i !== index));
  };

  const updateStop = (index: number, value: string) => {
    const newStops = [...stops];
    newStops[index] = value;
    setStops(newStops);
  };

  const calculateRoute = () => {
    if (pickup && destination) {
      setRouteCalculated(true);
    }
  };

  return (
    <section id="route-planner" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Route className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Plan Your Route
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Customize your journey with multiple stops, optimal pickup points, and flexible scheduling.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Route Planning Form */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Build Your Route</h3>
            
            <div className="space-y-6">
              {/* Pickup Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2 text-green-600" />
                  Pickup Location
                </label>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Enter pickup address or select from popular locations"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {popularPickups.map((location, index) => (
                    <button
                      key={index}
                      onClick={() => setPickup(location)}
                      className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded-full transition-colors"
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Stops */}
              {stops.map((stop, index) => (
                <div key={index}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Route className="w-4 h-4 inline mr-2 text-yellow-600" />
                    Stop {index + 1} (Optional)
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={stop}
                      onChange={(e) => updateStop(index, e.target.value)}
                      placeholder="Add a stop along the way"
                      className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={() => removeStop(index)}
                      className="px-3 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}

              {stops.length < 3 && (
                <button
                  onClick={addStop}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  + Add Another Stop
                </button>
              )}

              {/* Destination */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2 text-red-600" />
                  Final Destination
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Where would you like to go?"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <button
                onClick={calculateRoute}
                disabled={!pickup || !destination}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
              >
                <Calculator className="w-5 h-5 inline mr-2" />
                Calculate Route & Quote
              </button>
            </div>
          </div>

          {/* Route Results */}
          <div>
            {routeCalculated ? (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Route Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="font-medium">{pickup}</span>
                  </div>
                  
                  {stops.filter(stop => stop.trim()).map((stop, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span>{stop}</span>
                    </div>
                  ))}
                  
                  <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="font-medium">{destination}</span>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-6 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center mb-2">
                        <Clock className="w-5 h-5 text-blue-600 mr-2" />
                        <span className="font-semibold">Estimated Time</span>
                      </div>
                      <p className="text-2xl font-bold text-blue-600">4.5 hours</p>
                    </div>
                    <div>
                      <div className="flex items-center mb-2">
                        <Route className="w-5 h-5 text-blue-600 mr-2" />
                        <span className="font-semibold">Total Distance</span>
                      </div>
                      <p className="text-2xl font-bold text-blue-600">285 miles</p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h4 className="font-bold text-green-800 mb-2">Estimated Quote</h4>
                  <p className="text-3xl font-bold text-green-600 mb-2">$7,000</p>
                  <p className="text-sm text-green-700">Includes all stops, unlimited baggage, and premium amenities</p>
                </div>

                <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors">
                  Book This Route
                </button>
              </div>
            ) : (
              <div className="bg-gray-100 rounded-2xl p-8 text-center">
                <Route className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Route Planning</h3>
                <p className="text-gray-500">
                  Enter your pickup and destination to see route details and get an instant quote.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoutePlanner;