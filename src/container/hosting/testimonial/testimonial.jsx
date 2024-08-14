import React, {useEffect, useState} from "react"
import {Autoplay, EffectFade, Navigation, Pagination} from "swiper/modules"
import {Swiper, SwiperSlide} from "swiper/react"
// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import TestimonialItem from "./testimonial-item/testimonial-item"
import {TestimonialStyle} from "./testimonial.style"
function Testimonial({testimonialItems}) {
    const [newImages, setNewImages] = useState([]);
    useEffect(() => {
        const images = testimonialItems.map(({image}) => image);
        setNewImages(images);
    }, [testimonialItems]);
    return (
        <TestimonialStyle className="site-section site-testimonial-section">
            <div className="wrapper">
                <header className="section-header">
                    <span className="sub-title">Testimonials</span>
                    <h2 className="site-title site-title-big">
                        What our client are saying about us
                    </h2>
                </header>
            </div>
            <div className="wrapper">
                <Swiper
                    modules={[EffectFade, Navigation, Pagination, Autoplay]}
                    spaceBetween={50}
                    effect={"fade"}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    navigation
                    pagination={{
                        el: ".custom-pagination",
                        clickable: true,
                        renderBullet: (index, className) => {
                            return `<span class="${className} custom-bullet"><img src=${newImages[index]} alt="Swiper pagination Image ${index}" loading="lazy"/></span>`
                        },
                    }}
                    onSwiper={swiper => {
                    }}
                    onSlideChange={() => {
                    }}
                >
                    {testimonialItems.map(
                        ({image, infoContent, title, semiTitle}, index) => {
                            newImages.push(image)
                            return (
                                <SwiperSlide key={`testimonialItems${index}`}>
                                    <TestimonialItem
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
                        }
                    )}
                    <div className="custom-pagination"></div>
                </Swiper>

            </div>
        </TestimonialStyle>
    )
}
export default Testimonial
