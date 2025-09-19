'use client'; // هذا المكون تفاعلي، لذا يجب أن يكون Client Component

import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Image from 'next/image';

export default function MainSlider() {
  // إعدادات السلايدر
  const settings = {
    dots: true,       // إظهار النقاط بالأسفل
    infinite: true,
    speed: 500,
    slidesToShow: 1,  // عرض صورة واحدة فقط في كل مرة
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,      // إخفاء الأسهم
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Slider {...settings}>
        {/* الصورة الأولى */}
        <div>
          <Image
            src="/images/slider-1.jpg" // تأكد من أن مسار الصورة صحيح
            alt="Slider Image 1"
            width={1200}
            height={500}
            className="w-full h-[500px] object-cover rounded-lg"
          />
        </div>
        {/* الصورة الثانية */}
        <div>
          <Image
            src="/images/slider-2.jpg" // تأكد من أن مسار الصورة صحيح
            alt="Slider Image 2"
            width={1200}
            height={500}
            className="w-full h-[500px] object-cover rounded-lg"
          />
        </div>
        <div>
          <Image
            src="/images/slider-3.jpg" // تأكد من أن مسار الصورة صحيح
            alt="Slider Image 3"
            width={1200}
            height={500}
            className="w-full h-[500px] object-cover rounded-lg"
          />
        </div>
        
      </Slider>
    </div>
  );
}