import { HeartHandshake as Handshake, Users, Calendar, MapPin, Star, ArrowRight, Building2 } from 'lucide-react';

const Partnerships = () => {
  const partnerTypes = [
    {
      icon: Calendar,
      title: 'Event Planners',
      description: 'Seamless transportation solutions for weddings, corporate events, and special occasions.',
      benefits: ['Preferred partner rates', 'Priority booking', 'Dedicated support', 'Custom packages']
    },
    {
      icon: Building2,
      title: 'Corporate Travel Managers',
      description: 'Streamlined group transportation for business travel, retreats, and corporate events.',
      benefits: ['Volume discounts', 'Account management', 'Flexible billing', 'Travel reporting']
    },
    {
      icon: MapPin,
      title: 'Hotels & Venues',
      description: 'Offer premium transportation services to your guests with our white-label solutions.',
      benefits: ['Revenue sharing', 'Co-marketing', 'Guest satisfaction', 'Seamless booking']
    },
    {
      icon: Users,
      title: 'Travel Agencies',
      description: 'Expand your service offerings with luxury ground transportation options.',
      benefits: ['Commission structure', 'Training support', 'Marketing materials', 'API integration']
    }
  ];

  return (
    <section id="partnerships" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Handshake className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Partnership Opportunities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our network of trusted partners and offer your clients premium ground transportation 
            solutions. Together, we can redefine luxury travel.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {partnerTypes.map((partner, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 rounded-full p-3 mr-4">
                  <partner.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{partner.title}</h3>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {partner.description}
              </p>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 mb-3">Partner Benefits:</h4>
                {partner.benefits.map((benefit, benefitIndex) => (
                  <div key={benefitIndex} className="flex items-center space-x-3">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Partnership Process */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            How Partnership Works
          </h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Apply</h4>
              <p className="text-gray-600 text-sm">Submit partnership application with your business details</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Review</h4>
              <p className="text-gray-600 text-sm">We evaluate your application and schedule a partnership call</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Onboard</h4>
              <p className="text-gray-600 text-sm">Complete training and receive marketing materials</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Launch</h4>
              <p className="text-gray-600 text-sm">Start offering Ground FlexJet services to your clients</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg"
          >
            Become a Partner
            <ArrowRight className="w-6 h-6 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Partnerships;