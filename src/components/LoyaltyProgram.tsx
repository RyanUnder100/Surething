import { Crown, Gift, Star, TrendingUp, Users, Calendar } from 'lucide-react';

const LoyaltyProgram = () => {
  const tiers = [
    {
      name: 'Explorer',
      icon: Star,
      requirement: '1-2 trips',
      color: 'from-gray-500 to-gray-600',
      benefits: [
        '5% discount on future bookings',
        'Priority customer support',
        'Complimentary refreshments'
      ]
    },
    {
      name: 'Voyager',
      icon: TrendingUp,
      requirement: '3-5 trips',
      color: 'from-blue-500 to-blue-600',
      benefits: [
        '10% discount on all bookings',
        'Free route customization',
        'Premium snack selection',
        'Flexible cancellation (24hr)'
      ]
    },
    {
      name: 'Elite',
      icon: Crown,
      requirement: '6+ trips',
      color: 'from-yellow-500 to-yellow-600',
      benefits: [
        '15% discount on all bookings',
        'Guaranteed availability',
        'Complimentary champagne service',
        'Free cancellation anytime',
        'Dedicated account manager'
      ]
    }
  ];

  const rewards = [
    {
      icon: Gift,
      title: 'Referral Bonus',
      description: 'Earn $200 credit for each new customer you refer',
      action: 'Refer Friends'
    },
    {
      icon: Calendar,
      title: 'Birthday Perks',
      description: 'Special birthday month discount and complimentary upgrades',
      action: 'Join Program'
    },
    {
      icon: Users,
      title: 'Group Rewards',
      description: 'Extra savings when booking for corporate or family groups',
      action: 'Learn More'
    }
  ];

  return (
    <section id="loyalty" className="py-20 bg-gradient-to-br from-slate-900 to-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            FlexJet Elite Program
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            The more you travel with us, the more you save. Unlock exclusive benefits and 
            premium perks with our loyalty program.
          </p>
        </div>

        {/* Loyalty Tiers */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {tiers.map((tier, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all">
              <div className={`bg-gradient-to-r ${tier.color} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6`}>
                <tier.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">{tier.name}</h3>
              <p className="text-center text-gray-600 mb-6">{tier.requirement}</p>
              
              <div className="space-y-3">
                {tier.benefits.map((benefit, benefitIndex) => (
                  <div key={benefitIndex} className="flex items-center space-x-3">
                    <Star className="w-4 h-4 text-yellow-500 fill-current flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Rewards */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Earn More Rewards
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {rewards.map((reward, index) => (
              <div key={index} className="bg-white rounded-xl p-6 hover:shadow-lg transition-all">
                <reward.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h4 className="text-xl font-bold text-gray-900 mb-3">{reward.title}</h4>
                <p className="text-gray-600 mb-4">{reward.description}</p>
                <button className="text-blue-600 hover:text-blue-700 font-semibold">
                  {reward.action} →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Program Benefits */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl p-8 text-gray-900">
            <h3 className="text-2xl font-bold mb-4">Join the Elite Program Today</h3>
            <p className="text-lg mb-6 opacity-90">
              Start earning rewards from your very first trip. No fees, no expiration dates.
            </p>
            <button className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-3 rounded-lg font-bold transition-colors shadow-lg">
              Sign Up Free
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoyaltyProgram;