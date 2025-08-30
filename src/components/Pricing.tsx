import { useState } from 'react';
import { Calculator, Plane, Car, Check, X } from 'lucide-react';

const Pricing = () => {
  const [groupSize, setGroupSize] = useState(8);
  const [destination, setDestination] = useState('austin');

  const destinations = {
    austin: { name: 'Austin, TX', distance: '3 hours', airlineCost: 450 },
    houston: { name: 'Houston, TX', distance: '4 hours', airlineCost: 400 },
    newOrleans: { name: 'New Orleans, LA', distance: '5 hours', airlineCost: 550 },
    oklahomaCity: { name: 'Oklahoma City, OK', distance: '3.5 hours', airlineCost: 380 },
    littleRock: { name: 'Little Rock, AR', distance: '5 hours', airlineCost: 420 }
  };

  const groundFlexJetCost = 7000;
  const selectedDestination = destinations[destination as keyof typeof destinations];
  const airlineTotalCost = (selectedDestination.airlineCost + 60) * groupSize; // +$60 for baggage fees
  const groundFlexJetPerPerson = groundFlexJetCost / groupSize;
  const airlinePerPerson = airlineTotalCost / groupSize;
  const savings = airlineTotalCost - groundFlexJetCost;

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            One flat rate, no hidden fees. Compare our value against airline travel for your group.
          </p>
        </div>

        {/* Flat Rate Pricing */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mb-6">
              <Car className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Ground FlexJet Service</h3>
            <div className="text-6xl font-bold text-blue-600 mb-4">$7,000</div>
            <p className="text-xl text-gray-600 mb-8">Flat rate for up to 13 passengers</p>
            
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Professional Driver</h4>
                  <p className="text-gray-600">Licensed, insured, experienced</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Unlimited Baggage</h4>
                  <p className="text-gray-600">No weight or size restrictions</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Door-to-Door</h4>
                  <p className="text-gray-600">Pickup and drop-off anywhere</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Luxury Amenities</h4>
                  <p className="text-gray-600">WiFi, entertainment, refreshments</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">No Security Lines</h4>
                  <p className="text-gray-600">Skip TSA and airport hassles</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Flexible Schedule</h4>
                  <p className="text-gray-600">Travel on your timeline</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cost Calculator */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-8">
            <Calculator className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Cost Comparison Calculator</h3>
            <p className="text-gray-600">See how much you save compared to airline travel</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Group Size
              </label>
              <input
                type="range"
                min="2"
                max="13"
                value={groupSize}
                onChange={(e) => setGroupSize(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>2</span>
                <span className="font-semibold text-blue-600">{groupSize} passengers</span>
                <span>13</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination
              </label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {Object.entries(destinations).map(([key, dest]) => (
                  <option key={key} value={key}>
                    {dest.name} ({dest.distance})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Airline Costs */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <div className="flex items-center mb-4">
                <Plane className="w-8 h-8 text-red-600 mr-3" />
                <h4 className="text-xl font-bold text-red-800">Airline Travel</h4>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Flight cost per person:</span>
                  <span className="font-semibold">${selectedDestination.airlineCost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Baggage fees per person:</span>
                  <span className="font-semibold">$60</span>
                </div>
                <div className="flex justify-between text-red-600 font-bold border-t pt-3">
                  <span>Total for {groupSize} passengers:</span>
                  <span>${airlineTotalCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-red-600">
                  <span>Per person:</span>
                  <span>${airlinePerPerson.toFixed(0)}</span>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm text-red-700">
                <div className="flex items-center">
                  <X className="w-4 h-4 mr-2" />
                  <span>TSA security lines</span>
                </div>
                <div className="flex items-center">
                  <X className="w-4 h-4 mr-2" />
                  <span>Limited baggage</span>
                </div>
                <div className="flex items-center">
                  <X className="w-4 h-4 mr-2" />
                  <span>Airport transfers needed</span>
                </div>
              </div>
            </div>

            {/* Ground FlexJet Costs */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <div className="flex items-center mb-4">
                <Car className="w-8 h-8 text-green-600 mr-3" />
                <h4 className="text-xl font-bold text-green-800">Ground FlexJet</h4>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Flat rate (up to 13 passengers):</span>
                  <span className="font-semibold">$7,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Additional fees:</span>
                  <span className="font-semibold">$0</span>
                </div>
                <div className="flex justify-between text-green-600 font-bold border-t pt-3">
                  <span>Total for {groupSize} passengers:</span>
                  <span>$7,000</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Per person:</span>
                  <span>${groundFlexJetPerPerson.toFixed(0)}</span>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm text-green-700">
                <div className="flex items-center">
                  <Check className="w-4 h-4 mr-2" />
                  <span>No security lines</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-4 h-4 mr-2" />
                  <span>Unlimited baggage</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-4 h-4 mr-2" />
                  <span>Door-to-door service</span>
                </div>
              </div>
            </div>
          </div>

          {savings > 0 && (
            <div className="mt-8 text-center">
              <div className="inline-flex items-center bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full text-xl font-bold">
                You save ${savings.toLocaleString()} with Ground FlexJet!
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Pricing;