import React from "react"
import RoomStyle from "./room.style"

import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import RoomCard from "./room-card/room-card.jsx"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function RoomWrapper() {
  const data = useStaticQuery(
    graphql`
      query hotelRooms {
        allHotelJson {
          edges {
            node {
              hotelRooms {
                beds
                people
                price
                title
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
    `
  )

  const {hotelRooms} = data.allHotelJson.edges[0].node;

  return (
    <RoomStyle id="rooms">
      <div className="site-section site-room-section">
        <div className="wrapper">
          <header className="section-header">
            <h2 className="site-title site-title-big">
              Experience Luxury at Hoteller Suites
            </h2>
            <div className="section-subtitle">
              Step into a world of elegance and comfort with our exquisitely
              designed rooms and suites. Whether visiting for business or
              pleasure, our accommodations provide the perfect balance of
              contemporary luxury and timeless charm. From intimate standard
              rooms to expansive suites with stunning views, we have the ideal
              space for every guest.
            </div>
          </header>
        </div>
        <div className="room-section-swiper">
          <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination]}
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
            {hotelRooms &&
              hotelRooms.map(({ title, people, beds, price, image }, index) => {
                const newImage = getImage(image);
                return (
                  <SwiperSlide key={`${title}-${index}`}>
                    <RoomCard
                      title={title}
                      people={people}
                      beds={beds}
                      price={price}
                      image={newImage}
                    />
                  </SwiperSlide>
                )
              })}
          </Swiper>
        </div>
      </div>
    </RoomStyle>
  )
}

export default RoomWrapper
