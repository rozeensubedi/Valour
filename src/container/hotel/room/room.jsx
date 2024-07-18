import React from "react"
import RoomStyle from "./room.style"

import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import RoomCard from "./room-card"

function RoomWrapper() {
  return (
    <RoomStyle>
      <div className="site-section site-room-section">
        <div className="wrapper">
          <div className="column-row mb-20">
            <div className="column-6 column-md-12 column-sm-12 room-site-header">
              <h2 className="site-title site-title-big room-wrapper-title">
                <strong>Accommodation At Hoteller Suites</strong>
              </h2>
              <p>
                Indulge in elegance and relaxation as you step into our
                beautifully appointed rooms and suites. Whether you’re here for
                business or leisure, our accommodations offer the perfect blend
                of modern amenities and classic charm. From cozy standard rooms
                to spacious suites with breathtaking views, we have a space to
                suit every traveler’s needs.
              </p>
            </div>
            <div className="column-6"></div>
          </div>
          <div className="rooms-area">
            <Swiper
              // install Swiper modules
              modules={[Navigation, Pagination, A11y]}
              loop={false}
              spaceBetween= {30}
              slidesPerView={3.6}
              grabCursor={true}
              watchSlidesVisibility= {true}
              centeredSlides={true}
              pagination={false}
              scrollbar={{ draggable: true }}
              onSwiper={swiper => {}}
              onSlideChange={() => {}}
              aria-live="polite"
              breakpoints={{
                0: {
                  slidesPerView: 1.5,
                },
                768: {
                  spaceBetween: 30,
              slidesPerView: 3.6
                }
              }}
            >
              <SwiperSlide>
                <RoomCard/>
              </SwiperSlide>
              <SwiperSlide>
                <RoomCard/>
              </SwiperSlide>
              <SwiperSlide>
                <RoomCard/>
              </SwiperSlide>
              <SwiperSlide>
                <RoomCard/>
              </SwiperSlide>
              <SwiperSlide>
                <RoomCard/>
              </SwiperSlide>
              <SwiperSlide>
                <RoomCard/>
              </SwiperSlide>
              <SwiperSlide>
                <RoomCard/>
              </SwiperSlide>
              <SwiperSlide>
                <RoomCard/>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </RoomStyle>
  )
}

export default RoomWrapper
