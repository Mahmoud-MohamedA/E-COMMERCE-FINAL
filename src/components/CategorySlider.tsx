'use client';

import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Image from 'next/image';

type Category = {
  _id: string;
  name: string;
  image: string;
}

export default function CategorySlider({ categories }: { categories: Category[] }) {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false, // إخفاء الأسهم في الموبايل
    responsive: [
      { 
        breakpoint: 1280, 
        settings: { 
          slidesToShow: 5,
          slidesToScroll: 1
        } 
      },
      { 
        breakpoint: 1024, 
        settings: { 
          slidesToShow: 4,
          slidesToScroll: 1
        } 
      },
      { 
        breakpoint: 768, 
        settings: { 
          slidesToShow: 3,
          slidesToScroll: 1
        } 
      },
      { 
        breakpoint: 640, 
        settings: { 
          slidesToShow: 2.5,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: '10px'
        } 
      },
      { 
        breakpoint: 480, 
        settings: { 
          slidesToShow: 2,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: '20px'
        } 
      }
    ]
  };

  return (
    <div className="my-6 md:my-8">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-700 px-4 md:px-0">
        Shop Popular Categories
      </h2>
      
      <div className="category-slider px-2 md:px-0">
        <Slider {...settings}>
          {categories.map((category) => (
            <div key={category._id} className="px-1 md:px-2">
              <div className="text-center cursor-pointer group">
                <div className="relative h-24 md:h-32 lg:h-40 rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 768px) 30vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="mt-2 text-sm md:text-base font-semibold text-gray-800 truncate px-1">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Custom CSS for better mobile experience */}
      <style jsx global>{`
        .category-slider .slick-track {
          display: flex;
          align-items: center;
        }
        
        .category-slider .slick-slide {
          height: auto;
        }
        
        .category-slider .slick-slide > div {
          height: 100%;
        }

        @media (max-width: 640px) {
          .category-slider .slick-list {
            overflow: visible;
          }
          
          .category-slider .slick-track {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  );
}