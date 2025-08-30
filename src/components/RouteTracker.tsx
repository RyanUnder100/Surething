import { useState } from 'react';
import { MapPin, Clock, Navigation, Phone, User } from 'lucide-react';

interface TripData {
  driverName: string;
  vehicleInfo: string;
  currentLocation: string;
  estimatedArrival: string;
  progress: number;
  phone: string;
}

const RouteTracker = () => {
  const [trackingCode, setTrackingCode] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [tripData, setTripData] = useState<TripData | null>(null);

  // Simulate trip tracking data
  const simulateTracking = () => {
    if (trackingCode.length >= 6) {
      setIsTracking(true);
      setTimeout(() => {
        setTripData({
          driverName: 'Michael Rodriguez',
          vehicleInfo: 'Mercedes Sprinter - License: TX-GFJ-001',
          currentLocation: 'I-35 North, approaching Austin',
          estimatedArrival: '2:45 PM',
          progress: 65,
          phone: '(555) 123-4567'
        });
        setIsTracking(false);
      }, 2000);
    }
  };

  return (
    <section id="tracking" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Navigation className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Track Your Journey
          </h2>
          <p className="text-xl text-gray-600">
            Stay connected with real-time updates on your Ground FlexJet experience.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {!tripData ? (
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Enter Tracking Code</h3>
              <div className="max-w-md mx-auto">
                <input
                  type="text"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value.toUpperCase())}
                  placeholder="Enter your 6-digit tracking code"
                  className="w-full p-4 border border-gray-300 rounded-lg text-center text-lg font-mono focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                  maxLength={6}
                />
                <button
                  onClick={simulateTracking}
                  disabled={trackingCode.length < 6 || isTracking}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
                >
                  {isTracking ? 'Locating Vehicle...' : 'Track Journey'}
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Live Journey Status</h3>
                <button
                  onClick={() => setTripData(null)}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Enter New Code
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <User className="w-5 h-5 text-blue-600 mr-2" />
                    <h4 className="font-semibold text-gray-900">Your Driver</h4>
                  </div>
                  <p className="text-gray-700 font-medium">{tripData.driverName}</p>
                  <p className="text-sm text-gray-600">{tripData.vehicleInfo}</p>
                  <div className="flex items-center mt-3">
                    <Phone className="w-4 h-4 text-blue-600 mr-2" />
                    <span className="text-blue-600 font-medium">{tripData.phone}</span>
                  </div>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <Clock className="w-5 h-5 text-green-600 mr-2" />
                    <h4 className="font-semibold text-gray-900">Estimated Arrival</h4>
                  </div>
                  <p className="text-2xl font-bold text-green-600">{tripData.estimatedArrival}</p>
                  <p className="text-sm text-gray-600">On schedule</p>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">Journey Progress</span>
                  <span className="text-blue-600 font-semibold">{tripData.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${tripData.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center mb-3">
                  <MapPin className="w-5 h-5 text-gray-600 mr-2" />
                  <h4 className="font-semibold text-gray-900">Current Location</h4>
                </div>
                <p className="text-gray-700">{tripData.currentLocation}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RouteTracker;