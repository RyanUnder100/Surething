import { MapPin, Clock, Navigation } from 'lucide-react';

const ServiceArea = () => {
  const destinations = [
    { name: 'Austin, TX', distance: '3 hours', miles: '195 miles' },
    { name: 'Houston, TX', distance: '4 hours', miles: '240 miles' },
    { name: 'San Antonio, TX', distance: '4.5 hours', miles: '275 miles' },
    { name: 'Oklahoma City, OK', distance: '3.5 hours', miles: '206 miles' },
    { name: 'Little Rock, AR', distance: '5 hours', miles: '320 miles' },
    { name: 'New Orleans, LA', distance: '5.5 hours', miles: '350 miles' },
    { name: 'Tulsa, OK', distance: '4 hours', miles: '250 miles' },
    { name: 'Shreveport, LA', distance: '3.5 hours', miles: '220 miles' }
  ];

  return (
    <section id="service-area" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Service Area
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Serving destinations within 10 hours from our Dallas-Fort Worth headquarters. 
            Professional drivers ensure safe, comfortable travel to your destination.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map Placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-blue-800 mb-2">DFW Headquarters</h3>
                <p className="text-blue-700">10-hour service radius</p>
              </div>
            </div>
            <div className="absolute top-4 right-4 bg-white rounded-lg px-3 py-2 shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                <span className="text-sm font-medium">Service Area</span>
              </div>
            </div>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Popular Destinations</h3>
            <div className="space-y-4">
              {destinations.map((dest, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Navigation className="w-5 h-5 text-blue-600" />
                      <div>
                        <h4 className="font-semibold text-gray-900">{dest.name}</h4>
                        <p className="text-sm text-gray-600">{dest.miles}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 text-blue-600">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">{dest.distance}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
              <p className="text-sm text-blue-800">
                <strong>Custom Routes:</strong> Don't see your destination? We can travel anywhere within 
                our 10-hour service radius. Contact us for a custom quote.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;