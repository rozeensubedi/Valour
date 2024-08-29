import {
  FaFacebook,
  FaXTwitter,
  FaInstagram,
  FaPinterestP,
} from "react-icons/fa6"
import React from "react"
import BannerImgOne from "../../assets/images/travel/banner/banner-image-one.webp"
import BannerImgTwo from "../../assets/images/travel/banner/banner-image-two.webp"
import BannerImgThree from "../../assets/images/travel/banner/banner-image-three.webp"
import BannerImgFour from "../../assets/images/travel/banner/banner-image-four.webp"
import AboutIconOne from "../../assets/images/travel/about/about-icon-one.webp"
import AboutIconTwo from "../../assets/images/travel/about/about-icon-two.webp"

import DestinationImgOne from "../../assets/images/travel/destination/destination-image-one.webp"
import DestinationImgTwo from "../../assets/images/travel/destination/destination-image-two.webp"
import DestinationImgThree from "../../assets/images/travel/destination/destination-image-three.webp"

import TourImageOne from "../../assets/images/travel/popular-tours/tour-image-one.webp"
import TourImageTwo from "../../assets/images/travel/popular-tours/tour-image-two.webp"
import TourImageThree from "../../assets/images/travel/popular-tours/tour-image-three.webp"
import TourImageFour from "../../assets/images/travel/popular-tours/tour-image-four.webp"
import TourImageFive from "../../assets/images/travel/popular-tours/tour-image-five.webp"
import TourImageSix from "../../assets/images/travel/popular-tours/tour-image-six.webp"

import TestimonialImageOne from "../../assets/images/travel/testimonial/testimonial-image-one.webp"
import TestimonialImageTwo from "../../assets/images/travel/testimonial/testimonial-image-two.webp"
import TestimonialImageThree from "../../assets/images/travel/testimonial/testimonial-image-three.webp"
import TestimonialImageFour from "../../assets/images/travel/testimonial/testimonial-image-four.webp"
import TestimonialImageFive from "../../assets/images/travel/testimonial/testimonial-image-five.webp"

import BlogImageOne from "../../assets/images/travel/news-articles/blog-image-one.webp"
import BlogImageTwo from "../../assets/images/travel/news-articles/blog-image-two.webp"
import BlogImageThree from "../../assets/images/travel/news-articles/blog-image-three.webp"

import AccordianImageOne from "../../assets/images/travel/accordian/accordian-image-one.webp"
import AccordianImageTwo from "../../assets/images/travel/accordian/accordian-image-two.webp"
import AccordianImageThree from "../../assets/images/travel/accordian/accordian-image-three.webp"

export const data = {
  navLinks: [
    { title: "Home", link: "#" },
    { title: "About", link: "#about" },
    { title: "Popular Tours", link: "#popular-tours" },
    { title: "Blog", link: "#blog" },
  ],
  socialLinks: [
    { link: "https://www.facebook.com", icon: <FaFacebook /> },
    { link: "https://www.twitter.com", icon: <FaXTwitter /> },
    { link: "https://www.instagram.com", icon: <FaInstagram /> },
    { link: "https://www.pinterest.com", icon: <FaPinterestP /> },
  ],
  bannerItems: [
    {
      image: BannerImgOne,
      activities: 30,
      country: "Venice",
    },
    {
      image: BannerImgTwo,
      activities: 15,
      country: "Nepal",
    },
    {
      image: BannerImgThree,
      activities: 39,
      country: "Brazil",
    },
    {
      image: BannerImgFour,
      activities: 25,
      country: "Canada",
    },
  ],
  aboutItems: [
    {
      image: AboutIconOne,
      title: "Top-Tier Hotels",
      content: `We collaborate with the finest hotels, ensuring that every stay offers unparalleled comfort and luxury.`,
    },
    {
      image: AboutIconTwo,
      title: "Affordable Pricing",
      content: `Our competitive pricing guarantees that you receive exceptional value without sacrificing quality.`,
    },
  ],
  topDestination: [
    {
      image: DestinationImgOne,
      destination: "Rome, Italy",
      days: 4,
      price: 1500,
    },
    {
      image: DestinationImgTwo,
      destination: "Venice, Italy",
      days: 5,
      price: 2000,
    },
    {
      image: DestinationImgThree,
      destination: "Mumbai, India",
      days: 2,
      price: 300,
    },
  ],
  popularTours: [
    {
      image: TourImageOne,
      ribbon: "Best Seller",
      title: "Venice, Rome & Milan - 9 Days, 8 Nights",
      duration: 9,
      reviewCount: 1,
      previousPrice: 4300,
      currentPrice: 3500,
      link: "/",
    },
    {
      image: TourImageTwo,
      ribbon: "Best Seller",
      title: "Explore Switzerland - 5 Days, 4 Nights",
      duration: 5,
      reviewCount: 14,
      previousPrice: 3000,
      currentPrice: 2500,
      link: "/",
    },
    {
      image: TourImageThree,
      ribbon: "Best Seller",
      title: "Discover Japan - 9 Days, 8 Nights",
      duration: 9,
      reviewCount: 12,
      previousPrice: 6000,
      currentPrice: 5000,
      link: "/",
    },
    {
      image: TourImageFour,
      ribbon: "Best Seller",
      title: "Experience India - 9 Days, 8 Nights",
      duration: 9,
      reviewCount: 1,
      previousPrice: 2000,
      currentPrice: 1500,
      link: "/",
    },
    {
      image: TourImageFive,
      ribbon: "Best Seller",
      title: "Switzerland Adventure - 6 Days, 5 Nights",
      duration: 6,
      reviewCount: 45,
      previousPrice: 8000,
      currentPrice: 7000,
      link: "/",
    },
    {
      image: TourImageSix,
      ribbon: "Best Seller",
      title: "Rome Getaway - 5 Days, 4 Nights",
      duration: 5,
      reviewCount: 18,
      previousPrice: 3000,
      currentPrice: 2500,
      link: "/",
    },
  ],

  testimonials: [
    {
      image: TestimonialImageOne,
      content: `Booking with this travel agency transformed our vacation into an unforgettable adventure. Their meticulous planning and personalized approach ensured every detail was perfect. From seamless logistics to discovering hidden gems, they made our travel dreams come true, earning our trust and loyalty.`,
      name: "Tasha Stewart",
      designation: "Web Developer at Valour",
    },
    {
      image: TestimonialImageTwo,
      content: `This travel agency made our trip completely hassle-free. They took care of every detail, allowing us to fully relax and enjoy our vacation. Their insights into local culture and attractions added a special touch to our journey. Highly recommended!`,
      name: "Michael Brown",
      designation: "Graphic Designer at CreativeWorks",
    },
    {
      image: TestimonialImageThree,
      content: `The service from this travel agency was exceptional from start to finish. They went above and beyond to ensure our honeymoon was perfect. Their recommendations were spot-on, and their support throughout the trip was greatly appreciated. We couldn’t have asked for a better experience.`,
      name: "Sarah Johnson",
      designation: "Marketing Manager at Innovatech",
    },
    {
      image: TestimonialImageFour,
      content: `Our family vacation was a delight, thanks to the excellent services provided by this travel agency. They crafted an itinerary that suited all our preferences, ensuring everyone had a great time. The personal touches and attention to detail were truly impressive.`,
      name: "David Smith",
      designation: "Product Manager at TechSavvy",
    },
    {
      image: TestimonialImageFive,
      content: `Planning our corporate retreat was effortless with this travel agency. They understood our needs perfectly and organized everything flawlessly. From accommodations to activities, everything was top-notch. Our entire team was extremely satisfied with the experience.`,
      name: "Emily Davis",
      designation: "HR Director at SynergyCorp",
    },
  ],

  pricingTable: [
    {
      title: "Half Board",
      align: "left",
      pricing: "$50",
      features: [
        "Airport Transfers",
        "Minimum 3-Star Hotel",
        "Alcoholic Beverages",
        "Includes Museum Tickets",
        "Meals at Selected Restaurants",
      ],
    },
    {
      title: "Full Board",
      align: "center",
      pricing: "$80",
      features: [
        "Airport Transfers",
        "Minimum 4-Star Hotel",
        "Alcoholic Beverages",
        "All Museum Tickets Included",
        "All Meals Included",
      ],
    },
    {
      title: "All-Inclusive",
      align: "right",
      pricing: "$120",
      features: [
        "Airport Transfers",
        "Minimum 5-Star Hotel",
        "Premium Alcoholic Beverages",
        "All Museum Tickets Included",
        "All Meals and Snacks",
        "Spa and Wellness Access",
      ],
    },
  ],

  blogs: [
    {
      title: "Island Hopping and Weather Tips",
      content:
        "Explore the best practices for island hopping and how weather conditions can impact your travel plans. Our tips will help you make the most of your tropical adventures.",
      date: "July 24, 2024",
      author: "Emma Mark",
      image: BlogImageOne,
      link: "/",
    },
    {
      title: "Top 10 Beaches You Must Visit",
      content:
        "Discover the top 10 must-visit beaches around the world. From hidden gems to popular spots, our guide will help you find your perfect beach getaway.",
      date: "August 1, 2024",
      author: "John Doe",
      image: BlogImageTwo,
      link: "/",
    },
    {
      title: "Cultural Events You Shouldn’t Miss",
      content:
        "Dive into the most exciting cultural events happening around the globe. Our curated list will ensure you don’t miss out on unique experiences and festivals.",
      date: "August 3, 2024",
      author: "Jane Smith",
      image: BlogImageThree,
      link: "/",
    },
  ],

  accordians: [
    {
      title: "What are the top attractions in Paris?",
      image: AccordianImageOne,
      content: "Paris is home to numerous world-famous attractions.",
      contentList: ["Eiffel Tower views", "Louvre Museum masterpieces"],
    },
    {
      title: "What activities can I do in New Zealand?",
      image: AccordianImageTwo,
      content:
        "New Zealand is known for its adventurous activities and beautiful landscapes.",
      contentList: ["Bungee jumping Queenstown", "Milford Sound boat tour"],
    },
    {
      title: "Why should I visit Bali?",
      image: AccordianImageThree,
      content:
        "Bali is a popular destination for its beaches and cultural experiences.",
      contentList: ["Beaches of Nusa Dua", "Cultural hub Ubud"],
    },
  ],
  footerList: [
    {
      title: "Company",
      contentItems: [
        { text: "About Us", link: "/" },
        { text: "Careers", link: "/" },
        { text: "Press & Media", link: "/" },
      ],
    },
    {
      title: "Destinations",
      contentItems: [
        { text: "Europe", link: "/" },
        { text: "Asia", link: "/" },
        { text: "Australia", link: "/" },
        { text: "Africa", link: "/" },
        { text: "North America", link: "/" },
        { text: "South America", link: "/" },
        { text: "Antarctica", link: "/" },
      ],
    },
    {
      title: "Support",
      contentItems: [
        { text: "Contact Us", link: "/" },
        { text: "FAQs", link: "/" },
        { text: "Help Center", link: "/" },
      ],
    },
    {
      title: "Resources",
      contentItems: [
        { text: "Blog", link: "/" },
        { text: "Travel Guides", link: "/" },
        { text: "Destination Videos", link: "/" },
      ],
    },
  ],
}
