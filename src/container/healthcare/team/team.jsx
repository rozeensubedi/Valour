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

function Team() {
  return (
    <TeamStyle>
      <div className="site-section site-team-section">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-8">
              <header>
                <span className="sub-title">Our Doctors</span>
                <h2 className="site-title site-title-big">
                  Meet Our Specialists
                </h2>
              </header>
            </div>
            <div className="column column-4">
                <button>See All Doctors</button>
            </div>
          </div>
          <div className="team-section-slider">
            <Swiper
              // install Swiper modules
              modules={[Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={3}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: true }}
              onSwiper={swiper => console.log(swiper)}
              onSlideChange={() => console.log("slide change")}
            >
              <SwiperSlide>
                <div className="team-section-content">
                  <div className="team-content-image">
                    <img src={TeamImgOne} alt="Team Image"></img>
                  </div>
                  <div className="team-content-detail text-center">
                    <span className="team-sub-title">MEDICAL SPECIALIST</span>
                    <h3 className="site-title site-title-medium">
                      Dr. Eliza William
                    </h3>
                    <ul className="team-social-link">
                      <li>
                        <a href="">
                          <FaFacebookF />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaXTwitter />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaInstagram />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaLinkedinIn />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="team-section-content">
                  <div className="team-content-image">
                    <img src={TeamImgTwo} alt="Team Image"></img>
                  </div>
                  <div className="team-content-detail text-center">
                    <span className="team-sub-title">ASSISTANT SURGEON</span>
                    <h3 className="site-title site-title-medium">
                      Dr. Edward Berry
                    </h3>
                    <ul className="team-social-link">
                      <li>
                        <a href="">
                          <FaFacebookF />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaXTwitter />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaInstagram />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaLinkedinIn />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="team-section-content">
                  <div className="team-content-image">
                    <img src={TeamImgThree} alt="Team Image"></img>
                  </div>
                  <div className="team-content-detail text-center">
                    <span className="team-sub-title">CARDIOLOGIST</span>
                    <h3 className="site-title site-title-medium">
                      Dr. Raymond K. Flannery
                    </h3>
                    <ul className="team-social-link">
                      <li>
                        <a href="">
                          <FaFacebookF />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaXTwitter />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaInstagram />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaLinkedinIn />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="team-section-content">
                  <div className="team-content-image">
                    <img src={TeamImgFour} alt="Team Image"></img>
                  </div>
                  <div className="team-content-detail text-center">
                    <span className="team-sub-title">ASSISTANT SURGEON</span>
                    <h3 className="site-title site-title-medium">
                      Dr. Natalie R. Smith
                    </h3>
                    <ul className="team-social-link">
                      <li>
                        <a href="">
                          <FaFacebookF />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaXTwitter />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaInstagram />
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <FaLinkedinIn />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </TeamStyle>
  )
}

export default Team
