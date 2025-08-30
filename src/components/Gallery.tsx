import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const Gallery = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const images = [
    {
      url: 'https://images.pexels.com/photos/3593922/pexels-photo-3593922.jpeg?auto=compress&cs=tinysrgb&w=1200',
      title: 'Luxury Interior Seating',
      description: 'Premium leather captain chairs with individual climate control'
    },
    {
      url: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1200',
      title: 'Entertainment System',
      description: 'Individual screens with streaming capabilities and USB charging'
    },
    {
      url: 'https://images.pexels.com/photos/2526105/pexels-photo-2526105.jpeg?auto=compress&cs=tinysrgb&w=1200',
      title: 'Spacious Interior',
      description: 'High-roof design with ample headroom and legroom'
    },
    {
      url: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1200',
      title: 'Professional Exterior',
      description: 'Sleek, modern design that makes a statement'
    }
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section id="gallery" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Vehicle Gallery
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience luxury travel with our meticulously designed sprinter vans. 
            Every detail crafted for your comfort and convenience.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Image */}
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <img
              src={images[currentImage].url}
              alt={images[currentImage].title}
              className="w-full h-96 md:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            
            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-2xl font-bold mb-2">{images[currentImage].title}</h3>
              <p className="text-gray-200">{images[currentImage].description}</p>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Expand Button */}
            <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 rounded-lg transition-all">
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>

          {/* Thumbnail Navigation */}
          <div className="flex justify-center space-x-4 mt-6">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                  currentImage === index 
                    ? 'border-yellow-400 shadow-lg' 
                    : 'border-gray-600 hover:border-gray-400'
                }`}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Image Counter */}
          <div className="text-center mt-4">
            <span className="text-gray-400">
              {currentImage + 1} of {images.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;