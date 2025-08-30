import { Shield, Clock, Users, Star, Calendar } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Shield,
      title: 'Professional Drivers',
      description: 'Licensed, insured, and experienced drivers with commercial certifications and clean driving records.'
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Travel on your timeline. No rigid airline schedules or missed connections to worry about.'
    },
    {
      icon: Users,
      title: 'Group Comfort',
      description: 'Up to 13 passengers in luxury captain chairs with individual climate control and entertainment.'
    },
    {
      icon: Star,
      title: 'Premium Amenities',
      description: 'WiFi, charging ports, refreshments, and entertainment systems for the ultimate travel experience.'
    }
  ];

  const features = [
    'No TSA security lines',
    'Unlimited baggage allowance',
    'Door-to-door service',
    'Professional chauffeur',
    'Luxury interior amenities',
    'Flexible departure times',
    'Route customization',
    'Group travel coordination'
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose Ground FlexJet?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the freedom and luxury of premium ground transportation. 
            Skip the airport hassles and travel in first-class comfort.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <service.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Features Comparison */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Travel Without Limits
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                While airlines restrict your experience with security lines, baggage limits, and rigid schedules, 
                Ground FlexJet offers complete freedom and luxury for your group travel needs.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Luxury sprinter van exterior"
                className="rounded-xl shadow-lg w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-xl"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-bold text-lg">Mercedes Sprinter Fleet</h4>
                <p className="text-sm opacity-90">High-roof luxury configuration</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <a
            href="#booking"
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg"
          >
            <Calendar className="w-6 h-6 mr-2" />
            Check Availability
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;