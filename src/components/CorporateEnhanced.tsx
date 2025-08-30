import { useState } from 'react';
import { Building2, Users, Calendar, TrendingUp, Shield, CheckCircle, Phone } from 'lucide-react';

const CorporateEnhanced = () => {
  const [selectedPackage, setSelectedPackage] = useState('standard');

  const packages = {
    standard: {
      name: 'Standard Corporate',
      price: '$6,500',
      savings: '$500',
      features: [
        'Dedicated account manager',
        'Priority booking',
        'Flexible cancellation (48hr)',
        'Monthly billing',
        'Basic reporting'
      ]
    },
    premium: {
      name: 'Premium Corporate',
      price: '$6,000',
      savings: '$1,000',
      features: [
        'All Standard features',
        'Guaranteed availability',
        'Same-day booking',
        'Flexible cancellation (24hr)',
        'Advanced travel reporting',
        'Branded vehicle options'
      ]
    },
    enterprise: {
      name: 'Enterprise',
      price: 'Custom',
      savings: 'Up to $2,000',
      features: [
        'All Premium features',
        'Dedicated fleet allocation',
        'Custom branding',
        'API integration',
        'Real-time tracking dashboard',
        'Concierge services'
      ]
    }
  };

  const corporateFeatures = [
    {
      icon: Calendar,
      title: 'Advanced Booking System',
      description: 'Book trips up to 6 months in advance with automatic confirmations and calendar integration.'
    },
    {
      icon: TrendingUp,
      title: 'Travel Analytics',
      description: 'Detailed reporting on travel patterns, costs, and employee satisfaction metrics.'
    },
    {
      icon: Shield,
      title: 'Compliance & Safety',
      description: 'Full insurance coverage, background-checked drivers, and compliance with corporate travel policies.'
    },
    {
      icon: Users,
      title: 'Team Management',
      description: 'Manage multiple travelers, departments, and approval workflows through our corporate portal.'
    }
  ];

  return (
    <section id="corporate-enhanced" className="py-20 bg-gradient-to-br from-slate-900 to-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Building2 className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Corporate Travel Solutions
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Transform your corporate travel with premium ground transportation that saves time, 
            money, and enhances team productivity.
          </p>
        </div>

        {/* Package Selection */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white text-center mb-8">Choose Your Corporate Package</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(packages).map(([key, pkg]) => (
              <div
                key={key}
                onClick={() => setSelectedPackage(key)}
                className={`bg-white rounded-2xl p-6 cursor-pointer transition-all ${
                  selectedPackage === key 
                    ? 'ring-4 ring-yellow-400 shadow-2xl' 
                    : 'hover:shadow-xl'
                }`}
              >
                <div className="text-center mb-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h4>
                  <div className="text-3xl font-bold text-blue-600 mb-1">{pkg.price}</div>
                  <p className="text-sm text-green-600 font-semibold">Save {pkg.savings} per trip</p>
                </div>
                
                <div className="space-y-3">
                  {pkg.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Corporate Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {corporateFeatures.map((feature, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <feature.icon className="w-12 h-12 text-yellow-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-blue-100">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* ROI Calculator */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Corporate ROI Calculator
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-50 rounded-xl p-6">
              <h4 className="text-xl font-bold text-red-800 mb-4">Traditional Business Travel</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Flight costs (8 employees)</span>
                  <span className="font-semibold">$3,600</span>
                </div>
                <div className="flex justify-between">
                  <span>Airport parking/transport</span>
                  <span className="font-semibold">$240</span>
                </div>
                <div className="flex justify-between">
                  <span>Lost productivity (4 hours)</span>
                  <span className="font-semibold">$2,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Baggage fees</span>
                  <span className="font-semibold">$480</span>
                </div>
                <div className="flex justify-between font-bold text-red-600 border-t pt-2">
                  <span>Total Cost</span>
                  <span>$6,320</span>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <h4 className="text-xl font-bold text-green-800 mb-4">Ground FlexJet Corporate</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Transportation cost</span>
                  <span className="font-semibold">$6,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Productive travel time</span>
                  <span className="font-semibold text-green-600">+$1,500</span>
                </div>
                <div className="flex justify-between">
                  <span>No baggage fees</span>
                  <span className="font-semibold">$0</span>
                </div>
                <div className="flex justify-between">
                  <span>No parking/transport</span>
                  <span className="font-semibold">$0</span>
                </div>
                <div className="flex justify-between font-bold text-green-600 border-t pt-2">
                  <span>Net Value</span>
                  <span>$4,500</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full text-xl font-bold">
              Save $1,820 + Gain Productivity
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <button className="inline-flex items-center bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg">
            <Phone className="w-6 h-6 mr-2" />
            Schedule Corporate Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default CorporateEnhanced;