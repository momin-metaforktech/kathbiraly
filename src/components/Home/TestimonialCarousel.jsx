
import { Swiper, SwiperSlide, } from "swiper/react";
import { Navigation, EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import './testimonial.css'
const testimonials = [
  {
    name: "Jennifer",
    location: "Banani",
    text: "Kathbiraly is a fastest growing ecommerce site in Bangladesh.",
    image: "https://randomuser.me/api/portraits/women/65.jpg"
  },
  {
    name: "Ahmed",
    location: "Dhanmondi",
    text: "Amazing service! I was surprised by the quick delivery ",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Nadia",
    location: "Gulshan",
    text: "The best online platform I’ve used so far in Bangladesh. ",
    image: "https://randomuser.me/api/portraits/women/55.jpg"
  },
  {
    name: "Tania",
    location: "Mirpur",
    text: "Super reliable platform! Their delivery and customer ",
    image: "https://randomuser.me/api/portraits/women/62.jpg"
  },
  {
    name: "Rahim",
    location: "Uttara",
    text: "I love shopping here. It's simple, fast, and trustworthy.",
    image: "https://randomuser.me/api/portraits/men/41.jpg"
  }
];

const TestimonialCarousel = () => {


  return (
    <div className="relative bg-[#111827] text-white py-24 px-6 md:px-12 rounded-3xl overflow-hidden container mx-auto ">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#fca311]">Testimonial</h2>
        <p className="text-sm text-gray-400 mt-2">what customer say about us</p>
        <div className="w-12 mx-auto mt-2 border-b-2 border-white/30" />
      </div>

      {/* Swiper */}
      <Swiper
        loop={true}
        loopFillGroupWithBlank={true}
        pagination={{
          clickable: true,
        }}
        autoplay={{ delay: 1800 }}
        navigation={true}
        
        modules={[EffectCoverflow, Pagination, Navigation , Autoplay]}
        className="mySwiper"
        effect={"coverflow"}
        coverflowEffect={{
          rotate: 10,
          stretch: 50,
          depth: 200,
          modifier: 1,
          slideShadows: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 130,
          },
        }}

      >
        {testimonials.map((testimonial) => (
          <SwiperSlide className="swiper-slide ">
            <div className="px-5">
              <div className="testimonials-profile-circle flex flex-col">
                <p>{testimonial.text}</p>
                <img
                  src={testimonial.image}
                  alt="testimonial-avatar"
                  className="testimonial-avatar"
                />
              </div>
              
              <h6 className="review-by my-5">- {testimonial.name}</h6>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialCarousel;
