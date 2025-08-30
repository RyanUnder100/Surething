import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What is the maximum travel distance?',
      answer: 'We provide service within a 10-hour driving radius from our DFW headquarters. This covers most of Texas, Oklahoma, Arkansas, Louisiana, and parts of surrounding states.'
    },
    {
      question: 'How many passengers can you accommodate?',
      answer: 'Our luxury sprinter vans can comfortably seat up to 13 passengers with premium captain chairs, ensuring everyone travels in first-class comfort.'
    },
    {
      question: 'What amenities are included?',
      answer: 'Every vehicle includes premium leather seating, individual climate control, WiFi, entertainment systems, USB charging ports, refreshments, and ample storage space.'
    },
    {
      question: 'Are your drivers professionally licensed?',
      answer: 'Yes, all our drivers are professionally licensed, background-checked, and extensively trained. They maintain commercial driving licenses and undergo regular safety training.'
    },
    {
      question: 'What is your cancellation policy?',
      answer: 'We offer flexible cancellation up to 48 hours before your scheduled departure with a full refund. Cancellations within 48 hours are subject to a 50% fee.'
    },
    {
      question: 'Can you accommodate special requests?',
      answer: 'Absolutely! We can arrange special amenities, dietary accommodations, route modifications, and stops along the way. Just let us know your needs when booking.'
    },
    {
      question: 'How far in advance should I book?',
      answer: 'We recommend booking at least 2 weeks in advance, especially during peak travel seasons. However, we can often accommodate last-minute requests based on availability.'
    },
    {
      question: 'Do you provide round-trip service?',
      answer: 'Yes, we offer both one-way and round-trip services. Round-trip bookings often provide better value and ensure your return transportation is secured.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about Ground FlexJet's luxury travel service.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-gray-50 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;