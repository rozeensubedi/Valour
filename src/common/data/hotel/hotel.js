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
    { title: "Stay", link: "#stay" },
    { title: "Pages", link: "#pages" },
    { title: "News", link: "#news" },
  ],

  testimonials: [
    {
      image: TestimonialImageOne,
      date: "14 July",
      content: `Urna ornare conubia tincidunt cras pellentesque dui dictum mattis
              morbi pede penatibus facilisis dignissim suspendisse montes. Enim
              facilisis pulvinar platea.`,
      name: "Lula C. Davila",
    },
    {
      image: TestimonialImageTwo,
      date: "05 August",
      content: `Duis neque. Suscipit at non lorem taciti convallis
        placerat dictumst sagittis dis molestie pellentesque
        nunc interdum litora. Purus curae; volutpat.`,
      name: "Mary Callahan",
    },
    {
      image: TestimonialImageThree,
      date: "19 August",
      content: `Nullam per suscipit praesent, tincidunt id faucibus
                          auctor nisl dapibus metus erat bibendum. Ornare sit
                          vulputate vehicula accumsan volutpat litora.`,
      name: "Bobby Chapman",
    },
    {
      image: TestimonialImageFour,
      date: "20 July",
      content: `Etiam massa fusce. Orci auctor sollicitudin duis sodales nam sapien varius id purus purus commodo senectus curabitur duis. Mus fringilla.`,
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
      people: "1-5",
      beds: 4,
      price: "$840",
      image: RoomImageOne,
    },
    {
      title: "Marble Apartment",
      people: "1-5",
      beds: 4,
      price: "$840",
      image: RoomImageTwo,
    },
    {
      title: "River Suite",
      people: "1-5",
      beds: 4,
      price: "$840",
      image: RoomImageThree,
    },
    {
      title: "Family Penthouse",
      people: "1-5",
      beds: 4,
      price: "$840",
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
      title: "Gastronomic Dine",
      content: `Our restaurants use fresh, organic ingredients that are
                        locally produced and sourced. Delicious flavors and a
                        warm atmosphere are the perfect way to unwind.`,
      link: "http://",
    },
    {
      image:  ServiceImageTwo ,
      title: "Spa & Wellness",
      content: `Set in lush jungle, our modern spa embodies the calm of
        nature, offering extraordinary visual and auditory
        experiences that pamper and heal.`,
      link: "http://",
    },
    {
      image: ServiceImageThree ,
      title: "Island Activities",
      content: ` A playground for the over-and-underwater world
        adventurers. Surfing, diving, snorkeling, fishing,
        sailing, nature trails & villages to explore.`,
      link: "http://",
    },
    {image:ServiceImageFour,
    title:"Yoga Day",
    content:`Indulge in our holistic wellness experience with
        expert-led yoga classes, serene outdoor sessions, and
        private instruction`,
    link:"http://"},
  ],
}
