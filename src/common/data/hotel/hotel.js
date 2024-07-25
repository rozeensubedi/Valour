import TestimonialImageOne from "../../assets/images/hotel/testimonials/testimonial-image-one.webp";
import TestimonialImageTwo from "../../assets/images/hotel/testimonials/testimonial-image-two.webp";
import TestimonialImageThree from "../../assets/images/hotel/testimonials/testimonial-image-three.webp";
import TestimonialImageFour from "../../assets/images/hotel/testimonials/testimonial-image-four.webp";
import { FaCcVisa, FaCcPaypal, FaCcMastercard, FaCcStripe } from "react-icons/fa6"
import React from "react";
import RoomImageOne from "../../assets/images/hotel/rooms/room-image-one.webp";
import RoomImageTwo from "../../assets/images/hotel/rooms/room-image-two.webp";
import RoomImageThree from "../../assets/images/hotel/rooms/room-image-three.webp";
import RoomImageFour from "../../assets/images/hotel/rooms/room-image-four.webp";

export const data = {
testimonials: [
    {
        image: TestimonialImageOne,
        date: "14 July",
        content: `Urna ornare conubia tincidunt cras pellentesque dui dictum mattis
              morbi pede penatibus facilisis dignissim suspendisse montes. Enim
              facilisis pulvinar platea.`,
        name: "Lula C. Davila"
    },
    {
        image: TestimonialImageTwo,
        date: "05 August",
        content: `Duis neque. Suscipit at non lorem taciti convallis
        placerat dictumst sagittis dis molestie pellentesque
        nunc interdum litora. Purus curae; volutpat.`,
        name: "Mary Callahan"
    },
    {
        image: TestimonialImageThree,
        date: "19 August",
        content: `Nullam per suscipit praesent, tincidunt id faucibus
                          auctor nisl dapibus metus erat bibendum. Ornare sit
                          vulputate vehicula accumsan volutpat litora.`,
        name: "Bobby Chapman"
    },
    {
        image: TestimonialImageFour,
        date: "20 July",
        content: `Etiam massa fusce. Orci auctor sollicitudin duis sodales nam sapien varius id purus purus commodo senectus curabitur duis. Mus fringilla.`,
        name: "Bobby Chapman"
    },
],
quickLinks:[
    {title: 'About Us', link: "/"},
    {title: 'Ocean Fanatics', link: "/"},
    {title: 'Villas', link: "/"},
    {title: 'Culinary', link: "/"},
],
extraLinks:[
    {title: 'Contact Us', link: "/"},
    {title: 'Privacy Policy', link: "/"},
    {title: 'Terms Conditions', link: "/"},
    {title: 'FAQs', link: "/"},
],
address:"606-3727 Ullamcorper, Street Roseville NH 11523",
number: "+1 (414) 968 - 320",
paymentOptions: [<FaCcVisa />, <FaCcPaypal />, <FaCcMastercard />, <FaCcStripe />],
rooms: [
{title: 'River Suite', people: '1-5', beds:4,price:"$840", image: RoomImageOne},
{title: 'Marble Apartment', people: "1-5", beds:4,price: "$840", image: RoomImageTwo},
{title: 'River Suite', people: "1-5", beds:4,price: "$840", image: RoomImageThree},
{title: 'Family Penthouse', people: "1-5", beds:4,price: "$840", image: RoomImageFour},
],
};