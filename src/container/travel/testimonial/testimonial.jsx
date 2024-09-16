import React from "react"
import TestimonialStyle from "./testimonial.style"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/effect-fade"
import { EffectFade, Autoplay } from "swiper/modules"
import TestimonialItem from "./testimonial-item/testimonial-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Testimonial() {

  const data = useStaticQuery(graphql`
    query travelTestimonials {
  allTravelJson {
    edges {
      node {
        travelTestimonials {
          content
          designation
          name
          image {
            childImageSharp {
              gatsbyImageData
            }
          }
        }
      }
    }
  }
}
    `);

    const {travelTestimonials} = data.allTravelJson.edges[0].node;

  return (
    <TestimonialStyle>
      <div className="site-section site-testimonial-section">
        <div className="testimonial-linear-gradient"></div>
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Testimonials </span>
            <h2 className="site-title site-title-big">
              What’s Our Clients Saying!
            </h2>
            <div className="section-subtitle">
            Our clients rave about the exceptional experiences we provide, highlighting how we consistently exceed their expectations.

            </div>
          </header>
          <div className="testimonial-section-swiper">
            <Swiper
              spaceBetween={30}
              effect={"fade"}
              loop={true}
              autoplay={{
                delay: 6000,
                disableOnInteraction: false,
              }}
              modules={[EffectFade, Autoplay]}
            >
              {/* {travelTestimonials &&
                travelTestimonials.map(
                  ({ image, content, name, designation }, index) => {
                    const newSideImg = getImage(travelTestimonials[0].image.childImageSharp);

                    let sideImage = newSideImg.images.fallback.src;
                    const newImage = getImage(image.childImageSharp);
                    if (index > 0) { */}
                    {travelTestimonials.map(({ image, content, name, designation }, index) => {
                const newImage = getImage(image.childImageSharp);
                const sideImage = getImage(travelTestimonials[0].image.childImageSharp)?.images?.fallback?.src || '';

                return (
                  <SwiperSlide key={`${name}-${index}`}>
                    <TestimonialItem
                      image={newImage}
                      content={content}
                      name={name}
                      designation={designation}
                      sideImage={sideImage}
                    />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      </div>
    </TestimonialStyle>
  );
}

export default Testimonial
