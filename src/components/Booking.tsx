import { useState } from 'react';
import { Calendar, Clock, Users, MapPin, CheckCircle, X } from 'lucide-react';

const Booking = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [groupSize, setGroupSize] = useState(8);

  // Simple availability simulation
  const generateAvailability = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const isAvailable = Math.random() > 0.3; // 70% availability rate
      dates.push({
        date: date.toISOString().split('T')[0],
        display: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        available: isAvailable
      });
    }
    return dates;
  };

  const availability = generateAvailability();
  const timeSlots = [
    '6:00 AM', '8:00 AM', '10:00 AM', '12:00 PM', 
    '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'
  ];

  return (
    <section id="booking" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Check Availability & Book
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select your preferred date and time to check availability. Our team will confirm 
            your booking within 2 hours.
          </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Booking Form */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Booking Details</h3>
              
              <div className="space-y-6">
                {/* Group Size */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="w-4 h-4 inline mr-2" />
                    Group Size
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="13"
                    value={groupSize}
                    onChange={(e) => setGroupSize(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>2</span>
                    <span className="font-semibold text-blue-600">{groupSize} passengers</span>
                    <span>13</span>
                  </div>
                </div>

                {/* Pickup Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Pickup Location (DFW Area)
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your pickup address"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Destination */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Destination
                  </label>
                  <input
                    type="text"
                    placeholder="Where would you like to go?"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Trip Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trip Type
                  </label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>One Way</option>
                    <option>Round Trip</option>
                    <option>Multi-Day</option>
                  </select>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any special amenities, stops, or requirements?"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Availability Calendar */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                <Calendar className="w-6 h-6 inline mr-2" />
                Available Dates
              </h3>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                {availability.map((day, index) => (
                  <button
                    key={index}
                    onClick={() => day.available && setSelectedDate(day.date)}
                    disabled={!day.available}
                    className={`p-3 rounded-lg text-sm font-medium transition-all ${
                      selectedDate === day.date
                        ? 'bg-blue-600 text-white'
                        : day.available
                        ? 'bg-white border border-gray-300 hover:border-blue-500 text-gray-900'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{day.display}</span>
                      {day.available ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {selectedDate && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Available Times
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((time, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 rounded-lg text-sm font-medium transition-all ${
                          selectedTime === time
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-gray-300 hover:border-blue-500 text-gray-900'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedDate && selectedTime && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-center mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    <span className="font-semibold text-green-800">Available</span>
                  </div>
                  <p className="text-green-700 text-sm">
                    {availability.find(d => d.date === selectedDate)?.display} at {selectedTime}
                  </p>
                  <button className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors">
                    Request This Time Slot
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              Estimated cost for {groupSize} passengers: <span className="font-bold text-blue-600">${(7000 / groupSize).toFixed(0)} per person</span>
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg">
              Get Instant Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;