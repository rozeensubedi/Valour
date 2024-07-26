import React from "react"
import RoomStyle from "./room.style"

import { Navigation, Pagination, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import RoomCard from "./room-card/room-card.jsx"

function RoomWrapper({ rooms }) {
  return (
    <RoomStyle>
      <div className="site-section site-room-section">
        <div className="wrapper">
          <div className="column-row mb-30">
            <div className="column column-7 column-sm-12">
              <h2 className="site-title site-title-large">
                Accommodation At Hoteller Suites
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
          </div>
        </div>
        <div className="rooms-area">
          <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination, A11y]}
            loop={true}
            spaceBetween={50}
            slidesPerView={1}
            grabCursor={true}
            pagination={false}
            scrollbar={{ draggable: true }}
            onSwiper={swiper => {}}
            onSlideChange={() => {}}
            aria-label="Room Slider"
            breakpoints={{
              991: {
                slidesPerView: 1.5,
              },
              1200: {
                slidesPerView: 2.3,
              },
            }}
          >
            {rooms.map(({title, people, beds, price, image}, index) => {
            
              return <SwiperSlide key={`${title}-${index}`}>
                <RoomCard 
                title={title}
                people={people}
                beds={beds}
                price={price}
                image={image}
                />
              </SwiperSlide>
            })}

          
          </Swiper>
        </div>
      </div>
    </RoomStyle>
  )
}

export default RoomWrapper
