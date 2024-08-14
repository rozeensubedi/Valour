import React from "react"
import PopularCausesStyle from "./popular-causes.style"
import CausesImgOne from "../../../common/assets/images/charity/popular-causes/causes-image-one.webp"
import CausesImgTwo from "../../../common/assets/images/charity/popular-causes/causes-image-two.webp"
import CausesImgThree from "../../../common/assets/images/charity/popular-causes/causes-image-three.webp"
import CausesImgFour from "../../../common/assets/images/charity/popular-causes/causes-image-four.webp"
import CausesImgFive from "../../../common/assets/images/charity/popular-causes/causes-image-five.webp"
import { IoMdArrowRoundForward } from "react-icons/io"
import Box from "@mui/material/Box"
import Slider from "@mui/material/Slider"
import { styled } from "@mui/material/styles"
import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function valuetext(value) {
  return `${value}°C`
}

const CustomSlider = styled(Slider)({
  "& .MuiSlider-thumb": {
    width: 15, // Adjust the width of the thumb
    height: 15, // Adjust the height of the thumb
  },
})

function PopularCauses() {
  return (
    <PopularCausesStyle>
      <div className="site-section site-cause-section">
        <div className="wrapper">
          <header className="site-header text-center mb-50">
            <span className="sub-title">Popular Causes</span>
            <h2 className="site-title site-title-big">
              Give Donations for Latest Causes
            </h2>
            <p>
              Your generous donation is crucial in fostering positive change,
              bringing hope to those in need, and making a lasting impact on
              communities.
            </p>
          </header>
          <div className="causes-swiper-wrapper">
            <Swiper
              // install Swiper modules
              modules={[Pagination, A11y]}
              spaceBetween={30}
              loop={true}
              slidesPerView={3}
              pagination={{ clickable: true }}
              scrollbar={{ draggable: true }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
              aria-live="polite"
            >
              <SwiperSlide>
                <div className="cause-content-detail">
                  <div className="cause-content-image">
                    <img src={CausesImgOne} alt="Causes image" />
                  </div>
                  <div className="cause-progress-bar">
                    <span className="progress-bar-number">0%</span>
                    <Box sx={{ width: 300 }}>
                      <CustomSlider
                        disabled
                        aria-label="Temperature"
                        defaultValue={0}
                        getAriaValueText={valuetext}
                        color="secondary"
                      />
                    </Box>
                    <p>
                      <span>$0</span> Donated of <span>$1,800.00</span> Goals
                    </p>
                  </div>
                  <div className="cause-donation-content">
                    <h3 className="site-title site-title-medium">
                      Feed Nutrious Meals to a Poor Rural Child
                    </h3>
                    <div className="cause-donation-amount mb-20">
                      <div className="donation-amount-list">
                        <span className="donation-amount">$1,800.00</span>
                        <span className="donation-title">Goal</span>
                      </div>
                      <div className="donation-amount-list">
                        <span className="donation-amount">$0</span>
                        <span className="donation-title">Raised</span>
                      </div>
                      <div className="donation-amount-list">
                        <span className="donation-amount">$500</span>
                        <span className="donation-title">To Go</span>
                      </div>
                    </div>
                    <a href="#" className="button">
                      <span>Donate Now</span>
                      <IoMdArrowRoundForward size={20} />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="cause-content-detail">
                  <div className="cause-content-image">
                    <img src={CausesImgTwo} alt="Causes image" />
                  </div>
                  <div className="cause-progress-bar">
                    <span className="progress-bar-number">0%</span>
                    <Box sx={{ width: 300 }}>
                      <CustomSlider
                        disabled
                        aria-label="Temperature"
                        defaultValue={0}
                        getAriaValueText={valuetext}
                        color="secondary"
                      />
                    </Box>
                    <p>
                      <span>$0</span> Donated of <span>$1,800.00</span> Goals
                    </p>
                  </div>
                  <div className="cause-donation-content">
                    <h3 className="site-title site-title-medium">
                      Feed Nutrious Meals to a Poor Rural Child
                    </h3>
                    <div className="cause-donation-amount mb-20">
                      <div className="donation-amount-list">
                        <span className="donation-amount">$1,800.00</span>
                        <span className="donation-title">Goal</span>
                      </div>
                      <div className="donation-amount-list">
                        <span className="donation-amount">$0</span>
                        <span className="donation-title">Raised</span>
                      </div>
                      <div className="donation-amount-list">
                        <span className="donation-amount">$500</span>
                        <span className="donation-title">To Go</span>
                      </div>
                    </div>
                    <a href="#" className="button">
                      <span>Donate Now</span>
                      <IoMdArrowRoundForward size={20} />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="cause-content-detail">
                  <div className="cause-content-image">
                    <img src={CausesImgThree} alt="Causes image" />
                  </div>
                  <div className="cause-progress-bar">
                    <span className="progress-bar-number">0%</span>
                    <Box sx={{ width: 300 }}>
                      <CustomSlider
                        disabled
                        aria-label="Temperature"
                        defaultValue={0}
                        getAriaValueText={valuetext}
                        color="secondary"
                      />
                    </Box>
                    <p>
                      <span>$0</span> Donated of <span>$1,800.00</span> Goals
                    </p>
                  </div>
                  <div className="cause-donation-content">
                    <h3 className="site-title site-title-medium">
                      Feed Nutrious Meals to a Poor Rural Child
                    </h3>
                    <div className="cause-donation-amount mb-20">
                      <div className="donation-amount-list">
                        <span className="donation-amount">$1,800.00</span>
                        <span className="donation-title">Goal</span>
                      </div>
                      <div className="donation-amount-list">
                        <span className="donation-amount">$0</span>
                        <span className="donation-title">Raised</span>
                      </div>
                      <div className="donation-amount-list">
                        <span className="donation-amount">$500</span>
                        <span className="donation-title">To Go</span>
                      </div>
                    </div>
                    <a href="#" className="button">
                      <span>Donate Now</span>
                      <IoMdArrowRoundForward size={20} />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="cause-content-detail">
                  <div className="cause-content-image">
                    <img src={CausesImgFour} alt="Causes image" />
                  </div>
                  <div className="cause-progress-bar">
                    <span className="progress-bar-number">0%</span>
                    <Box sx={{ width: 300 }}>
                      <CustomSlider
                        disabled
                        aria-label="Temperature"
                        defaultValue={0}
                        getAriaValueText={valuetext}
                        color="secondary"
                      />
                    </Box>
                    <p>
                      <span>$0</span> Donated of <span>$1,800.00</span> Goals
                    </p>
                  </div>
                  <div className="cause-donation-content">
                    <h3 className="site-title site-title-medium">
                      Feed Nutrious Meals to a Poor Rural Child
                    </h3>
                    <div className="cause-donation-amount mb-20">
                      <div className="donation-amount-list">
                        <span className="donation-amount">$1,800.00</span>
                        <span className="donation-title">Goal</span>
                      </div>
                      <div className="donation-amount-list">
                        <span className="donation-amount">$0</span>
                        <span className="donation-title">Raised</span>
                      </div>
                      <div className="donation-amount-list">
                        <span className="donation-amount">$500</span>
                        <span className="donation-title">To Go</span>
                      </div>
                    </div>
                    <a href="#" className="button">
                      <span>Donate Now</span>
                      <IoMdArrowRoundForward size={20} />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="cause-content-detail">
                  <div className="cause-content-image">
                    <img src={CausesImgFive} alt="Causes image" />
                  </div>
                  <div className="cause-progress-bar">
                    <span className="progress-bar-number">0%</span>
                    <Box sx={{ width: 300 }}>
                      <CustomSlider
                        disabled
                        aria-label="Temperature"
                        defaultValue={0}
                        getAriaValueText={valuetext}
                        color="secondary"
                      />
                    </Box>
                    <p>
                      <span>$0</span> Donated of <span>$1,800.00</span> Goals
                    </p>
                  </div>
                  <div className="cause-donation-content">
                    <h3 className="site-title site-title-medium">
                      Feed Nutrious Meals to a Poor Rural Child
                    </h3>
                    <div className="cause-donation-amount mb-20">
                      <div className="donation-amount-list">
                        <span className="donation-amount">$1,800.00</span>
                        <span className="donation-title">Goal</span>
                      </div>
                      <div className="donation-amount-list">
                        <span className="donation-amount">$0</span>
                        <span className="donation-title">Raised</span>
                      </div>
                      <div className="donation-amount-list">
                        <span className="donation-amount">$500</span>
                        <span className="donation-title">To Go</span>
                      </div>
                    </div>
                    <a href="#" className="button">
                      <span>Donate Now</span>
                      <IoMdArrowRoundForward size={20} />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </PopularCausesStyle>
  )
}

export default PopularCauses
