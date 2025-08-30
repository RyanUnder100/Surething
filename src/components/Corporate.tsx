import { Building2, Users, Calendar, TrendingUp, Shield, Clock } from 'lucide-react';

const Corporate = () => {
  const benefits = [
    {
      icon: Users,
      title: 'Team Building',
      description: 'Transform travel time into productive team bonding and collaboration opportunities.'
    },
    {
      icon: Calendar,
      title: 'Flexible Scheduling',
      description: 'Depart and return on your schedule, not the airlines. Perfect for multi-day corporate events.'
    },
    {
      icon: TrendingUp,
      title: 'Cost Effective',
      description: 'Often more economical than airline travel for groups, especially when factoring in productivity gains.'
    },
    {
      icon: Shield,
      title: 'Reliable Service',
      description: 'No flight delays or cancellations. Professional drivers ensure on-time arrival every time.'
    }
  ];

  const useCases = [
    'Corporate Retreats & Off-sites',
    'Executive Team Travel',
    'Client Entertainment',
    'Conference Transportation',
    'Sales Team Meetings',
    'Training Sessions',
    'Company Events',
    'Board Meetings'
  ];

  return (
    <section id="corporate" className="py-20 bg-gradient-to-br from-slate-900 to-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Building2 className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Corporate Travel Solutions
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Elevate your corporate travel experience. Ground FlexJet provides premium group transportation 
            that turns travel time into productive team time.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/15 transition-all">
              <benefit.icon className="w-12 h-12 text-yellow-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
              <p className="text-blue-100">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Corporate Features */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Corporate Features</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Clock className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Dedicated Account Management</h4>
                  <p className="text-gray-600">Personal account manager for all your corporate travel needs</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Calendar className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Priority Booking</h4>
                  <p className="text-gray-600">Guaranteed availability for corporate accounts with advance notice</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <TrendingUp className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Volume Discounts</h4>
                  <p className="text-gray-600">Special pricing for frequent corporate travelers</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Shield className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Comprehensive Insurance</h4>
                  <p className="text-gray-600">Full coverage and liability protection for corporate travel</p>
                </div>
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Perfect For</h3>
            <div className="grid grid-cols-2 gap-3">
              {useCases.map((useCase, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">{useCase}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 rounded-xl">
              <h4 className="font-semibold text-blue-900 mb-2">Corporate Packages Available</h4>
              <p className="text-blue-800 text-sm">
                Contact us to discuss custom corporate packages, including multi-trip discounts, 
                dedicated vehicles, and tailored service agreements.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg"
          >
            <Building2 className="w-6 h-6 mr-2" />
            Get Corporate Quote
          </a>
        </div>
      </div>
    </section>
  );
};

export default Corporate;