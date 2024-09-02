import React from "react"
import MySkillsStyle from "./my-skills.style"
import SkillImgOne from "../../../common/assets/images/portfolio/skills/skills-image-one.webp"
import SkillImgTwo from "../../../common/assets/images/portfolio/skills/skills-image-two.webp"
import SkillImgThree from "../../../common/assets/images/portfolio/skills/skills-image-three.webp"
import SkillImgFour from "../../../common/assets/images/portfolio/skills/skills-image-four.webp"
import SkillImgFive from "../../../common/assets/images/portfolio/skills/skills-image-five.webp"
import SkillImgSix from "../../../common/assets/images/portfolio/skills/skills-image-six.webp"
import SkillImgSeven from "../../../common/assets/images/portfolio/skills/skills-image-seven.webp"
import SkillImgEight from "../../../common/assets/images/portfolio/skills/skills-image-eight.webp"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function MySkills() {
  return (
    <MySkillsStyle>
      <div className="site-section site-skill-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">thingsto know</span>
            <h2 className="site-title site-title-big">My Skills</h2>
            <div className="section-subtitle">
              We put your ideas and thus your wishes in the form of a unique web
              project that inspires you and you customers.
            </div>
          </header>
          <div className="skill-section-swiper">
            <Swiper
              // install Swiper modules
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              loop={true}
              pagination={{ clickable: true }}
              autoplay={{
                delay: 6000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                567: {
                  slidesPerView: 2,
                },
                767: {
                  slidesPerView: 3,
                },
                991: {
                  slidesPerView: 4,
                },
                1200: {
                  slidesPerView: 5,
                },
              }}
              onSwiper={swiper => console.log(swiper)}
              onSlideChange={() => console.log("slide change")}
            >
              <SwiperSlide>
                <div className="skill-section-content text-center">
                  <div className="skill-inner-contnet">
                    <div className="skill-content-image">
                      <img src={SkillImgOne} alt="Skills imsge" />
                    </div>
                    <span className="skill-percentage">90%</span>
                  </div>
                  <p>React</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="skill-section-content text-center">
                  <div className="skill-inner-contnet">
                    <div className="skill-content-image">
                      <img src={SkillImgTwo} alt="Skills imsge" />
                    </div>
                    <span className="skill-percentage">85%</span>
                  </div>
                  <p>XD</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="skill-section-content text-center">
                  <div className="skill-inner-contnet">
                    <div className="skill-content-image">
                      <img src={SkillImgThree} alt="Skills imsge" />
                    </div>
                    <span className="skill-percentage">80%</span>
                  </div>
                  <p>JavaScript</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="skill-section-content text-center">
                  <div className="skill-inner-contnet">
                    <div className="skill-content-image">
                      <img src={SkillImgFour} alt="Skills imsge" />
                    </div>
                    <span className="skill-percentage">92%</span>
                  </div>
                  <p>Figma</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="skill-section-content text-center">
                  <div className="skill-inner-contnet">
                    <div className="skill-content-image">
                      <img src={SkillImgFive} alt="Skills imsge" />
                    </div>
                    <span className="skill-percentage">98%</span>
                  </div>
                  <p>WordPress</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="skill-section-content text-center">
                  <div className="skill-inner-contnet">
                    <div className="skill-content-image">
                      <img src={SkillImgSix} alt="Skills imsge" />
                    </div>
                    <span className="skill-percentage">86%</span>
                  </div>
                  <p>Sketch</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="skill-section-content text-center">
                  <div className="skill-inner-contnet">
                    <div className="skill-content-image">
                      <img src={SkillImgSeven} alt="Skills imsge" />
                    </div>
                    <span className="skill-percentage">87%</span>
                  </div>
                  <p>Python</p>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="skill-section-content text-center">
                  <div className="skill-inner-contnet">
                    <div className="skill-content-image">
                      <img src={SkillImgEight} alt="Skills imsge" />
                    </div>
                    <span className="skill-percentage">75%</span>
                  </div>
                  <p>Joomla</p>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </MySkillsStyle>
  )
}

export default MySkills
