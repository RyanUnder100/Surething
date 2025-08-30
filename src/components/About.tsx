import { Award, Users, MapPin, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, number: '500+', label: 'Happy Customers' },
    { icon: MapPin, number: '50,000+', label: 'Miles Traveled' },
    { icon: Award, number: '4.9/5', label: 'Customer Rating' },
    { icon: Clock, number: '100%', label: 'On-Time Record' }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Redefining Group Travel from DFW
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Ground FlexJet was founded on a simple principle: group travel should be luxurious, 
              convenient, and stress-free. Based in the Dallas-Fort Worth area, we serve travelers 
              within a 10-hour radius with premium ground transportation that rivals first-class air travel.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Our professional drivers and luxury Mercedes Sprinter vans provide an unmatched travel 
              experience for groups of up to 13 passengers. Skip the airport hassles and travel on 
              your schedule with unlimited baggage and door-to-door service.
            </p>
            
            {/* Mission Statement */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-700">
                To transform group travel by providing luxury, convenience, and flexibility that 
                traditional airlines simply cannot match. We believe the journey should be as 
                memorable as the destination.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3593922/pexels-photo-3593922.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Luxury van interior"
              className="rounded-2xl shadow-xl w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h4 className="text-xl font-bold">First-Class Interior</h4>
              <p className="opacity-90">Premium comfort for every passenger</p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Trusted by Hundreds of Travelers
          </h3>
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mt-20 bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Excellence</h4>
              <p className="text-gray-600">
                We maintain the highest standards in vehicle maintenance, driver training, and customer service.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Reliability</h4>
              <p className="text-gray-600">
                Your schedule is our priority. We guarantee on-time service and professional communication.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Flexibility</h4>
              <p className="text-gray-600">
                Travel on your timeline with customizable routes and flexible scheduling options.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;