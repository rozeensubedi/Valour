import React from "react"
import { TestimonialStyle } from "./testimonial.style"
import { PiQuotesBold } from "react-icons/pi"
import { BiSolidLeftArrow } from "react-icons/bi"
import { EffectFade, Navigation, Pagination } from "swiper/modules"
import clientImgOne from "../../../common/assets/images/hosting/testimonials/client-one.png"
import clientImgTwo from "../../../common/assets/images/hosting/testimonials/client-two.png"
import clientImgThree from "../../../common/assets/images/hosting/testimonials/client-three.png"
import { Swiper, SwiperSlide } from "swiper/react"
import './style.css';
// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"


function Testimonial() {
  const images = [clientImgOne, clientImgTwo, clientImgThree];
  return (
    <TestimonialStyle>
      <div className="site-section site-testimonial-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-12">
              <header className="mb-50">
                <span className="sub-title">Testimonials</span>
                <h2 className="site-title site-title-big">
                  What our client are saying <br /> about us
                </h2>
              </header>
              <Swiper
                modules={[EffectFade, Navigation, Pagination]}
                spaceBetween={50}
                effect={"fade"}
                slidesPerView={1}
                navigation
                pagination={{ 
                el: '.custom-pagination',  
                  clickable: true,
                  renderBullet:(index, className)=>{
                    return `<span class="${className} custom-bullet"><img src=${images[index]}/></span>`;
                  }
                
                }}
                onSwiper={swiper => console.log(swiper)}
                onSlideChange={() => console.log("slide change")}
              >
                <SwiperSlide>
                  <div className="testimonial-section-content">
                    <div className="testimonial-image">
                      <img src={clientImgOne} alt="Client Image" />
                    </div>
                    <div className="testimonial-section-details">
                      <div className="testimonial-header mb-50">
                        <span className="sub-title">Testimonials</span>
                        <h2 className="site-title site-title-big">
                          What our client are saying <br /> about us
                        </h2>
                      </div>
                      <div className="testimonial-info">
                        <BiSolidLeftArrow />
                        <PiQuotesBold />
                        <p>
                          Vitae per elit pretium placerat convallis dolor neque
                          mas dignissim nisl est hac ullamcorper ac curabitur
                          integer eti am magna maximus nec luctus consequat
                          euismod tellus morbi gravida maecenas tristique
                          blandit magnis laoreet viverra lorem eros nibh letius
                          suspendisse.
                        </p>
                        <h3 className="site-title site-title-medium">
                          Mitchel Johnson
                        </h3>
                        <span className="testimonial-sub-title">Developer</span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="testimonial-section-content">
                    <div className="testimonial-image">
                      <img src={clientImgTwo} alt="Client Image" />
                    </div>
                    <div className="testimonial-section-details">
                      <div className="testimonial-header mb-50">
                        <span className="sub-title">Testimonials</span>
                        <h2 className="site-title site-title-big">
                          What our client are saying <br /> about us
                        </h2>
                      </div>

                      <div className="testimonial-info">
                        <BiSolidLeftArrow />
                        <PiQuotesBold />
                        <p>
                          Vitae per elit pretium placerat convallis dolor neque
                          mas dignissim nisl est hac ullamcorper ac curabitur
                          integer eti am magna maximus nec luctus consequat
                          euismod tellus morbi gravida maecenas tristique
                          blandit magnis laoreet viverra lorem eros nibh letius
                          suspendisse.
                        </p>
                        <h3 className="site-title site-title-medium">
                          Cheryl S. Aguilar
                        </h3>
                        <span className="testimonial-sub-title">Designer</span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="testimonial-section-content">
                    <div className="testimonial-image">
                      <img src={clientImgThree} alt="Client Image" />
                    </div>
                    <div className="testimonial-info">
                      <BiSolidLeftArrow />
                      <PiQuotesBold />
                      <p>
                        Vitae per elit pretium placerat convallis dolor neque
                        mas dignissim nisl est hac ullamcorper ac curabitur
                        integer eti am magna maximus nec luctus consequat
                        euismod tellus morbi gravida maecenas tristique blandit
                        magnis laoreet viverra lorem eros nibh letius
                        suspendisse.
                      </p>
                      <h3 className="site-title site-title-medium">
                        Rhys Cameron
                      </h3>
                      <span className="testimonial-sub-title">Developer</span>
                    </div>
                  </div>
                </SwiperSlide>
                <div className="custom-pagination">

                </div>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonial
