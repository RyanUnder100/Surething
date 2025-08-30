import { Users, Wifi, Coffee, Smartphone, Shield, Star } from 'lucide-react';

const Fleet = () => {
  const amenities = [
    {
      icon: Users,
      title: 'Captain Chairs',
      description: 'Premium leather seating for up to 13 passengers with individual armrests and reclining capability'
    },
    {
      icon: Wifi,
      title: 'High-Speed WiFi',
      description: 'Complimentary internet access throughout your journey for work or entertainment'
    },
    {
      icon: Coffee,
      title: 'Refreshments',
      description: 'Complimentary beverages and snacks available during your trip'
    },
    {
      icon: Smartphone,
      title: 'Entertainment System',
      description: 'Individual screens with streaming capabilities and USB charging ports at every seat'
    },
    {
      icon: Shield,
      title: 'Climate Control',
      description: 'Individual temperature controls for personalized comfort throughout the cabin'
    },
    {
      icon: Star,
      title: 'Premium Sound',
      description: 'High-quality audio system with noise cancellation for a peaceful journey'
    }
  ];

  const specifications = [
    { label: 'Passenger Capacity', value: 'Up to 13 passengers' },
    { label: 'Vehicle Type', value: 'Mercedes Sprinter High-Roof' },
    { label: 'Luggage Capacity', value: 'Unlimited (large rear storage)' },
    { label: 'Interior Height', value: '6\'4" standing room' },
    { label: 'Safety Rating', value: '5-Star NHTSA Rating' },
    { label: 'Driver Certification', value: 'Commercial License + Training' }
  ];

  return (
    <section id="fleet" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Luxury Fleet
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience first-class comfort in our meticulously designed Mercedes Sprinter vans. 
            Every detail crafted for your luxury travel experience.
          </p>
        </div>

        {/* Main Fleet Image */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Ground FlexJet luxury sprinter van"
              className="w-full h-96 md:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-3xl font-bold mb-2">Mercedes Sprinter High-Roof</h3>
              <p className="text-xl opacity-90">Luxury configuration for 13 passengers</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Amenities */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Premium Amenities</h3>
            <div className="space-y-6">
              {amenities.map((amenity, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-blue-100 rounded-full p-3 flex-shrink-0">
                    <amenity.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">{amenity.title}</h4>
                    <p className="text-gray-600">{amenity.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Specifications */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Vehicle Specifications</h3>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="space-y-4">
                {specifications.map((spec, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
                    <span className="font-medium text-gray-700">{spec.label}</span>
                    <span className="font-semibold text-gray-900">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety Features */}
            <div className="mt-8 bg-blue-50 rounded-xl p-6">
              <h4 className="text-xl font-bold text-blue-900 mb-4">Safety & Reliability</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-800">Advanced safety systems and airbags</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-800">Regular maintenance and inspections</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-800">GPS tracking and emergency communication</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-800">Comprehensive insurance coverage</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Experience Luxury Travel?</h3>
            <p className="text-blue-100 mb-6">
              Book your Ground FlexJet experience today and discover the difference luxury ground transportation makes.
            </p>
            <a
              href="#booking"
              className="inline-flex items-center bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-3 rounded-lg font-bold transition-colors"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fleet;