import React, {useEffect, useState} from "react"
import { TestimonialStyle } from "./testimonial.style"
import { EffectFade, Navigation, Pagination } from "swiper/modules"
import clientImgOne from "../../../common/assets/images/hosting/testimonials/client-one.png"
import clientImgTwo from "../../../common/assets/images/hosting/testimonials/client-two.png"
import clientImgThree from "../../../common/assets/images/hosting/testimonials/client-three.png"
import { Swiper, SwiperSlide } from "swiper/react"
import "./style.css"
// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import TestimonialItem from "./testimonial-item"

function Testimonial({ testimonialItems }) {
  const [images, changeImages] = useState([]);
 let  newImages = [];
  useEffect(()=>{
    testimonialItems.forEach(({image}) => {
      newImages.push(image);
    });
    changeImages(newImages)
  },[])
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
                  el: ".custom-pagination",
                  clickable: true,
                  renderBullet: (index, className) => {
                    return `<span class="${className} custom-bullet"><img src=${newImages[index]}/></span>`
                  },
                }}
                onSwiper={swiper => {}}
                onSlideChange={() => {}}
              >
                {testimonialItems.map(({image, infoContent, title, semiTitle}, index) => {
                    newImages.push(image);
                    // if(index == testimonialItems.length - 1){
                    //   changeImages(newImages);
                    // }
                  return (
                    <SwiperSlide>
                      <TestimonialItem
                      key={`testimonialItems${index}`}
                        itemClass="testimonial-section-content"
                        imageWrapperClass="testimonial-image"
                        image={image}
                        altImage="Client Image"
                        infoClass="testimonial-info"
                        infoContent={infoContent}
                        titleClass="site-title site-title-medium"
                        title={title}
                        semiTitleClass="testimonial-sub-title"
                        semiTitle={semiTitle}
                      />
                    </SwiperSlide>
                  )
                })}
           
                <div className="custom-pagination"></div>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </TestimonialStyle>
  )
}

export default Testimonial
