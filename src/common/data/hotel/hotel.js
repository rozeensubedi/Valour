import TestimonialImageOne from "../../assets/images/hotel/testimonials/testimonial-image-one.webp"
import TestimonialImageTwo from "../../assets/images/hotel/testimonials/testimonial-image-two.webp"
import TestimonialImageThree from "../../assets/images/hotel/testimonials/testimonial-image-three.webp"
import TestimonialImageFour from "../../assets/images/hotel/testimonials/testimonial-image-four.webp"
import {
  FaCcVisa,
  FaCcPaypal,
  FaCcMastercard,
  FaCcStripe,
} from "react-icons/fa6"
import React from "react"
import RoomImageOne from "../../assets/images/hotel/rooms/room-image-one.webp"
import RoomImageTwo from "../../assets/images/hotel/rooms/room-image-two.webp"
import RoomImageThree from "../../assets/images/hotel/rooms/room-image-three.webp"
import RoomImageFour from "../../assets/images/hotel/rooms/room-image-four.webp"

import InstagramImageOne from "../../assets/images/hotel/instagram/instagram-image-one.webp"
import InstagramImageTwo from "../../assets/images/hotel/instagram/instagram-image-two.webp"
import InstagramImageThree from "../../assets/images/hotel/instagram/instagram-image-three.webp"
import InstagramImageFour from "../../assets/images/hotel/instagram/instagram-image-four.webp"
import InstagramImageFive from "../../assets/images/hotel/instagram/instagram-image-five.webp"
import InstagramImageSix from "../../assets/images/hotel/instagram/instagram-image-six.webp"
import InstagramImageSeven from "../../assets/images/hotel/instagram/instagram-image-seven.webp"
import InstagramImageEight from "../../assets/images/hotel/instagram/instagram-image-eight.webp"

import ServiceItemOne from "../../assets/images/hotel/service/service-items/service-items-one.webp"
import ServiceItemTwo from "../../assets/images/hotel/service/service-items/service-items-two.webp"
import ServiceItemThree from "../../assets/images/hotel/service/service-items/service-items-three.webp"
import ServiceItemFour from "../../assets/images/hotel/service/service-items/service-items-four.webp"
import ServiceItemFive from "../../assets/images/hotel/service/service-items/service-items-five.webp"
import ServiceImageOne from "../../assets/images/hotel/service/service-image-one.webp"
import ServiceImageTwo from "../../assets/images/hotel/service/service-image-two.webp"
import ServiceImageThree from "../../assets/images/hotel/service/service-image-three.webp"
import ServiceImageFour from "../../assets/images/hotel/service/service-image-four.webp"



export const data = {
  navbarItems: [
    { title: "Home", link: "#home" },
    { title: "Rooms", link: "#rooms" },
    { title: "Services", link: "#services" },
    { title: "Testimonials", link: "#testimonials" },
  ],

  testimonials: [
    {
      image: TestimonialImageOne,
      date: "14 July",
      content: `The serene atmosphere and impeccable service at the resort exceeded all my expectations. I left feeling rejuvenated and can't wait to return.`,
      name: "Lula C. Davila",
    },
    {
      image: TestimonialImageTwo,
      date: "05 August",
      content: `A perfect getaway! The attention to detail in every aspect of the stay, from the rooms to the activities, made this an unforgettable experience.`,
      name: "Mary Callahan",
    },
    {
      image: TestimonialImageThree,
      date: "19 August",
      content: `The resort offers a unique blend of luxury and tranquility. Every moment spent here was pure bliss. Highly recommended for anyone seeking relaxation.`,
      name: "Bobby Chapman",
    },
    {
      image: TestimonialImageFour,
      date: "20 July",
      content: `An incredible stay! The staff went above and beyond to ensure our comfort, and the amenities were top-notch. We'll definitely be back.`,
      name: "Bobby Chapman",
    },
  ],
  
  quickLinks: [
    { title: "About Us", link: "/" },
    { title: "Ocean Fanatics", link: "/" },
    { title: "Villas", link: "/" },
    { title: "Culinary", link: "/" },
  ],
  extraLinks: [
    { title: "Contact Us", link: "/" },
    { title: "Privacy Policy", link: "/" },
    { title: "Terms Conditions", link: "/" },
    { title: "FAQs", link: "/" },
  ],
  address: "606-3727 Ullamcorper, Street Roseville NH 11523",
  number: "+1 (414) 968 - 320",
  paymentOptions: [
    <FaCcVisa />,
    <FaCcPaypal />,
    <FaCcMastercard />,
    <FaCcStripe />,
  ],
  rooms: [
    {
      title: "River Suite",
      people: "1-3",
      beds: 2,
      price: "$450",
      image: RoomImageOne,
    },
    {
      title: "Marble Apartment",
      people: "1-4",
      beds: 3,
      price: "$620",
      image: RoomImageTwo,
    },
    {
      title: "Ocean View Suite",
      people: "1-5",
      beds: 4,
      price: "$980",
      image: RoomImageThree,
    },
    {
      title: "Family Penthouse",
      people: "1-6",
      beds: 5,
      price: "$1,250",
      image: RoomImageFour,
    },
  ],
  instagramImages: [
    InstagramImageOne,
    InstagramImageTwo,
    InstagramImageThree,
    InstagramImageFour,
    InstagramImageFive,
    InstagramImageSix,
    InstagramImageSeven,
    InstagramImageEight,
  ],
  activites: [
    { image: ServiceItemOne, text: "POOL & SPA" },
    { image: ServiceItemTwo, text: "LAUNDRY" },
    { image: ServiceItemThree, text: "ROOM SERVICE" },
    { image: ServiceItemFour, text: "PORTER" },
    { image: ServiceItemFive, text: "DINING" },
  ],
  services: [
    {
      image: ServiceImageOne,
      title: "Gastronomic Dining",
      content: `Our restaurants feature fresh, organic ingredients sourced locally. Enjoy delicious flavors and a warm atmosphere as you unwind.`,
      link: "/",
    },
    {
      image: ServiceImageTwo,
      title: "Spa & Wellness",
      content: `Nestled in lush greenery, our modern spa offers a tranquil escape with exceptional visual and auditory experiences for relaxation and rejuvenation.`,
      link: "/",
    },
    {
      image: ServiceImageThree,
      title: "Island Adventures",
      content: `Explore a world of activities, both above and below the water. Enjoy surfing, diving, snorkeling, fishing, sailing, and scenic nature trails.`,
      link: "/",
    },
    {
      image: ServiceImageFour,
      title: "Yoga Retreat",
      content: `Immerse yourself in holistic wellness with expert-led yoga classes, serene outdoor sessions, and personalized instruction.`,
      link: "/",
    },
  ],
  
}
