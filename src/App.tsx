import { useState } from 'react';
import { Phone, Mail, MapPin, Users, Shield, Clock, Star, ArrowRight, Menu, X, Plane, Car, Wifi, Coffee, CheckCircle } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    email: '',
    phone: '',
    preferredRoute: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-2 rounded-lg">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Ground FlexJet</span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a href="#routes" className="hover:text-blue-600 transition-colors">Routes & Pricing</a>
              <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How It Works</a>
              <a href="#waitlist" className="hover:text-blue-600 transition-colors">Join Waitlist</a>
              <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
            </nav>

            <div className="hidden md:block">
              <a href="#waitlist" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-6 py-2 rounded-lg font-semibold transition-colors">
                Join the Waitlist
              </a>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900">
        <div className="absolute inset-0 bg-black/40"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1920)'
          }}
        ></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Skip the Airport.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Travel Together.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
            Luxury Sprinter van service from Dallas — no TSA, no hassle, just ride.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#waitlist"
              className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg"
            >
              Join the Waitlist
            </a>
            <a
              href="#routes"
              className="inline-flex items-center bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/30 px-8 py-4 rounded-lg font-semibold text-lg transition-all"
            >
              View Routes & Pricing
            </a>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                1
              </div>
              <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">We Pick You Up</h3>
              <p className="text-gray-600">Choose your pickup spot in Dallas—home, hotel, or office.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                2
              </div>
              <Car className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Luxury Travel</h3>
              <p className="text-gray-600">Recline in premium captain's chairs with Wi-Fi, entertainment, outlets, and refreshments.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                3
              </div>
              <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Direct Drop-Off</h3>
              <p className="text-gray-600">Arrive at your destination with no transfers and no hassle—just comfort.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Routes & Pricing */}
      <section id="routes" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Featured Routes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Dallas → Fredericksburg</h3>
              <p className="text-gray-600 mb-4">Wine country trips made easy.</p>
              <div className="text-3xl font-bold text-blue-600 mb-2">From $249</div>
              <p className="text-sm text-gray-500">per person one way</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Dallas → Austin / San Antonio</h3>
              <p className="text-gray-600 mb-4">Perfect for weekend getaways.</p>
              <div className="text-3xl font-bold text-blue-600 mb-2">From $299</div>
              <p className="text-sm text-gray-500">per person one way</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 ring-2 ring-yellow-400">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Dallas → Nashville</h3>
              <p className="text-gray-600 mb-4">Luxury road trip without the airport.</p>
              <div className="text-3xl font-bold text-blue-600 mb-2">Starting at $549</div>
              <p className="text-sm text-gray-500 mb-3">per person one way</p>
              <p className="text-xs text-yellow-600 font-medium">Shared ride format. Reserve your seat; we'll confirm final departure time once minimum riders are met.</p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-600">Transparent pricing. No hidden fees. Group discounts available.</p>
          </div>
        </div>
      </section>

      {/* Why It's Better */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Ground FlexJet?
            </h2>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            <div className="text-center">
              <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">No TSA Lines</h3>
              <p className="text-sm text-gray-600">Keep your shoes on and your liquids in your bag.</p>
            </div>
            <div className="text-center">
              <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Door-to-Door</h3>
              <p className="text-sm text-gray-600">We pick you up and drop you off.</p>
            </div>
            <div className="text-center">
              <Star className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Premium Comfort</h3>
              <p className="text-sm text-gray-600">Captain's chairs, fast Wi-Fi, power outlets, and entertainment.</p>
            </div>
            <div className="text-center">
              <Coffee className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Bring More Gear</h3>
              <p className="text-sm text-gray-600">Luggage, coolers, guitars, or wedding decor—no problem.</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Social & Stress-Free</h3>
              <p className="text-sm text-gray-600">Travel together and start the fun on the road.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Perfect for Any Occasion
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <img
                src="https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Bachelorette group in van"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Bachelorette Trips</h3>
              <p className="text-gray-600">Gather the crew and go.</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <img
                src="https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Family road trip in van"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Family Vacations</h3>
              <p className="text-gray-600">Comfortable seats, space for bags, easier with kids.</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Corporate team in van"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Corporate Retreats</h3>
              <p className="text-gray-600">Team bonding starts on the road.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-20 bg-gradient-to-br from-blue-900 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Join the Waitlist
            </h2>
            <p className="text-xl text-blue-100">
              Be the first to know when shared routes launch. Early subscribers get 20% off their first trip.
            </p>
          </div>

          {!isSubmitted ? (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone (Optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="(555) 123-4567"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Route</label>
                  <select
                    value={formData.preferredRoute}
                    onChange={(e) => setFormData({...formData, preferredRoute: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a route</option>
                    <option value="fredericksburg">Fredericksburg</option>
                    <option value="austin-san-antonio">Austin/San Antonio</option>
                    <option value="nashville">Nashville</option>
                  </select>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 py-4 px-6 rounded-lg font-bold text-lg transition-colors"
                >
                  Join & Get 20% Off
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-green-800 mb-4">Thanks! You're on the list.</h3>
              <p className="text-green-700">We'll email you launch dates and early-bird seat releases.</p>
            </div>
          )}
        </div>
      </section>

      {/* Booking Explainer */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              How Booking Works During Pilot
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Pick Route & Date</h4>
              <p className="text-gray-600 text-sm">Choose your preferred route and travel dates</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Hold Your Spot</h4>
              <p className="text-gray-600 text-sm">Secure with a refundable reservation</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Confirm Departure</h4>
              <p className="text-gray-600 text-sm">Once the ride fills, we confirm your departure time</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Enjoy Luxury Travel</h4>
              <p className="text-gray-600 text-sm">Door-to-door comfort and convenience</p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-600">Pricing is per person, one way. Private charters available on request.</p>
          </div>
        </div>
      </section>

      {/* Tracking */}
      <section id="tracking" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Track Your Journey
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Enter 6-digit code to check status</h3>
              <div className="max-w-md mx-auto">
                <input
                  type="text"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value.toUpperCase())}
                  placeholder="ABC123"
                  className="w-full p-4 border border-gray-300 rounded-lg text-center text-lg font-mono focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                  maxLength={6}
                />
                <button
                  disabled={trackingCode.length < 6}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
                >
                  Track Journey
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Riders Love Ground FlexJet
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 mb-4">"Way easier than flying. We booked a girls' trip to Fredericksburg and loved it!"</p>
              <p className="text-sm text-gray-500">— Pilot rider</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-gray-700 mb-4">"Super comfortable seats and door-to-door was clutch."</p>
              <p className="text-sm text-gray-500">— Pilot rider</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-2">Is the $549 Nashville price per person?</h3>
              <p className="text-gray-700">Yes. Pricing is per person for one-way shared rides during the pilot.</p>
            </div>
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-2">Do you offer private charters?</h3>
              <p className="text-gray-700">Yes—request a quote. Private trips often price better for groups.</p>
            </div>
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-2">What's included onboard?</h3>
              <p className="text-gray-700">Captain's chairs, Wi-Fi, outlets, entertainment, bottled water, and light snacks.</p>
            </div>
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-2">How much luggage can I bring?</h3>
              <p className="text-gray-700">One checked-size bag plus a carry-on per person. Ask us about oversized items.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 to-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-6">
              Let's Plan Your Trip
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Have questions? We're here to help.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <Phone className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">📞 (555) 123-FLEX</h3>
              </div>
              <div>
                <Mail className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">📧 info@groundflexjet.com</h3>
              </div>
              <div>
                <MapPin className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">📍 Dallas–Fort Worth, TX</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;