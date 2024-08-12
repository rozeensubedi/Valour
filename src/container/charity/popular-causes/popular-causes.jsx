import React from "react"
import PopularCausesStyle from "./popular-causes.style"
import CauseOne from "../../../common/assets/images/charity/popular-causes/cause-1.jpg"
import { GiPeaceDove } from "react-icons/gi"
import { IoMdArrowRoundForward } from "react-icons/io"
import Box from "@mui/material/Box"
import Slider from "@mui/material/Slider"
import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

function valuetext(value) {
  return `${value}°C`
}

function PopularCauses() {
  return (
    <PopularCausesStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="semi-title">
            <GiPeaceDove size={18} />

            <span>Popular Causes</span>
          </div>
          <h3 className="site-title site-title-big mb-30">
            Give Donations for Latest Causes
          </h3>
          <div className="causes-items">
          <Swiper
                // install Swiper modules
                modules={[ Pagination, A11y]}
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
                <div className="cause-donation-item">
              <div className="image-wrapper mb-50">
                <img src={CauseOne} />
              </div>
              <div className="cause-donation-item-content">
                <h4 className="site-title site-title-medium">
                  Feed Nutrious Meals to a Poor Rural Child
                </h4>
                <div className="amount-area mb-30">
                  <div className="column-row">
                    <div className="column column-4">
                      Goal
                      <span>$1,800.00</span>
                    </div>
                    <div className="column column-4">
                      Raised
                      <span>$0</span>
                    </div>
                    <div className="column column-4">
                      To Go
                      <span>$500</span>
                    </div>
                  </div>
                </div>
                <a href="#" className="button">
                  <span>Donate Now</span>
                  <IoMdArrowRoundForward size={20} />
                </a>
                <div className="progress-denoter">
                  <strong>0%</strong>
                  <Box sx={{ width: 300 }}>
                    <Slider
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
              </div>
            </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="cause-donation-item">
              <div className="image-wrapper mb-50">
                <img src={CauseOne} />
              </div>
              <div className="cause-donation-item-content">
                <h4 className="site-title site-title-medium">
                  Feed Nutrious Meals to a Poor Rural Child
                </h4>
                <div className="amount-area mb-30">
                  <div className="column-row">
                    <div className="column column-4">
                      Goal
                      <span>$1,800.00</span>
                    </div>
                    <div className="column column-4">
                      Raised
                      <span>$0</span>
                    </div>
                    <div className="column column-4">
                      To Go
                      <span>$500</span>
                    </div>
                  </div>
                </div>
                <a href="#" className="button">
                  <span>Donate Now</span>
                  <IoMdArrowRoundForward size={20} />
                </a>
                <div className="progress-denoter">
                  <strong>0%</strong>
                  <Box sx={{ width: 300 }}>
                    <Slider
                    disabled
                      aria-label="Temperature"
                      defaultValue={30}
                      getAriaValueText={valuetext}
                      color="secondary"
                    />
                  </Box>
                  <p>
                    <span>$0</span> Donated of <span>$1,800.00</span> Goals
                  </p>
                </div>
              </div>
            </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="cause-donation-item">
              <div className="image-wrapper mb-50">
                <img src={CauseOne} />
              </div>
              <div className="cause-donation-item-content">
                <h4 className="site-title site-title-medium">
                  Feed Nutrious Meals to a Poor Rural Child
                </h4>
                <div className="amount-area mb-30">
                  <div className="column-row">
                    <div className="column column-4">
                      Goal
                      <span>$1,800.00</span>
                    </div>
                    <div className="column column-4">
                      Raised
                      <span>$0</span>
                    </div>
                    <div className="column column-4">
                      To Go
                      <span>$500</span>
                    </div>
                  </div>
                </div>
                <a href="#" className="button">
                  <span>Donate Now</span>
                  <IoMdArrowRoundForward size={20} />
                </a>
                <div className="progress-denoter">
                  <strong>0%</strong>
                  <Box sx={{ width: 300 }}>
                    <Slider
                    disabled
                      aria-label="Temperature"
                      defaultValue={30}
                      getAriaValueText={valuetext}
                      color="secondary"
                    />
                  </Box>
                  <p>
                    <span>$0</span> Donated of <span>$1,800.00</span> Goals
                  </p>
                </div>
              </div>
            </div>
                </SwiperSlide>
                <SwiperSlide>
                <div className="cause-donation-item">
              <div className="image-wrapper mb-50">
                <img src={CauseOne} />
              </div>
              <div className="cause-donation-item-content">
                <h4 className="site-title site-title-medium">
                  Feed Nutrious Meals to a Poor Rural Child
                </h4>
                <div className="amount-area mb-30">
                  <div className="column-row">
                    <div className="column column-4">
                      Goal
                      <span>$1,800.00</span>
                    </div>
                    <div className="column column-4">
                      Raised
                      <span>$0</span>
                    </div>
                    <div className="column column-4">
                      To Go
                      <span>$500</span>
                    </div>
                  </div>
                </div>
                <a href="#" className="button">
                  <span>Donate Now</span>
                  <IoMdArrowRoundForward size={20} />
                </a>
                <div className="progress-denoter">
                  <strong>0%</strong>
                  <Box sx={{ width: 300 }}>
                    <Slider
                    disabled
                      aria-label="Temperature"
                      defaultValue={30}
                      getAriaValueText={valuetext}
                      color="secondary"
                    />
                  </Box>
                  <p>
                    <span>$0</span> Donated of <span>$1,800.00</span> Goals
                  </p>
                </div>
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
