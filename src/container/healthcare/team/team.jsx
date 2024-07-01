import React from "react"
import TeamStyle from "./team.style"
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6"
import TeamImgOne from "../../../common/assets/images/healthcare/team/team-img-one.jpg"
import TeamImgTwo from "../../../common/assets/images/healthcare/team/team-img-two.jpg"
import TeamImgThree from "../../../common/assets/images/healthcare/team/team-img-three.jpg"
import TeamImgFour from "../../../common/assets/images/healthcare/team/team-img-four.jpg"
import { Pagination, Autoplay } from "swiper/modules"

import { Swiper, SwiperSlide } from "swiper/react"
import { data } from "../../../common/data/healthcare"

function Team() {
  const { ourDoctors} = data
  return (
    <TeamStyle>
      <div className="site-section site-team-section">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-8 column-xs-12 mb-xs-30">
              <header>
                <span className="sub-title">Our Doctors</span>
                <h2 className="site-title site-title-big">
                  Meet Our Specialists
                </h2>
              </header>
            </div>
            <div className="column column-4 column-xs-12">
              <button>See All Doctors</button>
            </div>
          </div>
          <div className="team-section-slider">
            <Swiper
              // install Swiper modules
              modules={[Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                768: {
                  slidesPerView: 2,
                },
                992: {
                  slidesPerView: 3,
                },
              }}
              pagination={{ clickable: true }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
            >
              {ourDoctors.map(
                ({ name, designation, socialLinks, image ,animationAttribute}, index) => {
                  return (
                    <SwiperSlide>
                      <div className="team-section-content" data-aos={animationAttribute}>
                        <div className="team-content-image">
                          <img src={image} alt="Team Image"></img>
                        </div>
                        <div className="team-content-detail text-center">
                          <span className="team-sub-title">{designation}</span>
                          <h3 className="site-title site-title-medium">
                            {name}
                          </h3>
                          <ul className="team-social-link">
                            {socialLinks.map(({ link, icon }, index) => {
                              return (
                                <li>
                                  <a href={link}>{icon}</a>
                                </li>
                              )
                            })}
                          </ul>
                        </div>
                      </div>
                    </SwiperSlide>
                  )
                }
              )}
            </Swiper>
          </div>
        </div>
      </div>
    </TeamStyle>
  )
}

export default Team
