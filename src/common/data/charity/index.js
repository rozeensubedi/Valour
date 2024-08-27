import BannerImgOne from "../../assets/images/charity/banner/banner-image-one.webp"
import BannerImgTwo from "../../assets/images/charity/banner/banner-image-two.webp"
import BannerImgThree from "../../assets/images/charity/banner/banner-image-three.webp"
import BannerImgFour from "../../assets/images/charity/banner/banner-image-four.webp"

import ServiceImgOne from "../../assets/images/charity/services/service-image-one.webp"
import ServiceImgTwo from "../../assets/images/charity/services/service-image-two.webp"
import ServiceImgThree from "../../assets/images/charity/services/service-image-three.webp"
import ServiceImgFour from "../../assets/images/charity/services/service-image-four.webp"
import ServiceImgFive from "../../assets/images/charity/services/service-image-five.webp"
import ServiceImgSix from "../../assets/images/charity/services/service-image-six.webp"

import CausesImgOne from "../../assets/images/charity/popular-causes/causes-image-one.webp"
import CausesImgTwo from "../../assets/images/charity/popular-causes/causes-image-two.webp"
import CausesImgThree from "../../assets/images/charity/popular-causes/causes-image-three.webp"
import CausesImgFour from "../../assets/images/charity/popular-causes/causes-image-four.webp"
import CausesImgFive from "../../assets/images/charity/popular-causes/causes-image-five.webp"

import TeamImgOne from "../../assets/images/charity/team/team-image-one.webp"
import TeamImgTwo from "../../assets/images/charity/team/team-image-two.webp"
import TeamImgThree from "../../assets/images/charity/team/team-image-three.webp"

import { GiPeaceDove, GiOpenBook, GiHealthNormal } from "react-icons/gi"
import { FaHandsHelping } from "react-icons/fa"
import React from "react"
import {
  FaFacebook,
  FaTwitter,
  FaWhatsapp,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa"

import AuthorImgOne from "../../assets/images/charity/testimonial/author-image-one.webp"
import AuthorImgTwo from "../../assets/images/charity/testimonial/author-image-two.webp"
import AuthorImgThree from "../../assets/images/charity/testimonial/author-image-three.webp"
import AuthorImgFour from "../../assets/images/charity/testimonial/author-image-four.webp"

import BlogImgOne from "../../assets/images/charity/blog/blog-image-one.webp"
import BlogImgTwo from "../../assets/images/charity/blog/blog-image-two.webp"

const data = {
  banner: [
    {
      subTitle: "Non-Profit Charity Foundation",
      title: "Empower Children Through Education",
      description:
        "Join us in providing quality education to underprivileged children. Together, we can break the cycle of poverty and build a brighter future.",
      image: BannerImgOne,
      link: "/",
    },
    {
      subTitle: "Non-Profit Charity Foundation",
      title: "Fight Global Hunger",
      description:
        "Millions of people go to bed hungry every day. Your support can help provide nutritious meals to those in need and combat the hunger crisis.",
      image: BannerImgTwo,
      link: "/",
    },
    {
      subTitle: "Non-Profit Charity Foundation",
      title: "Support Education for All",
      description:
        "Every child deserves a chance to learn. Your donation can help us bring education to remote areas and ensure no child is left behind.",
      image: BannerImgThree,
      link: "/",
    },
    {
      subTitle: "Non-Profit Charity Foundation",
      title: "Raise Your Hands for Education",
      description:
        "Help us provide essential learning materials and resources to children in need. Together, we can create a world where every child thrives.",
      image: BannerImgFour,
      link: "/",
    },
  ],
  
  navList: [
    { text: "Home", link: "/" },
    { text: "Causes", link: "#causes" },
    { text: "About us", link: "#about-us" },
    { text: "Blog", link: "#blog" },
    { text: "Team", link: "#team" },
    { text: "Faq", link: "#faq" },
  ],
  services: [
    {
      image: ServiceImgOne,
      title: "Fundraising for the Needy",
      description:
        "Support communities in need by providing essential resources and education to improve living conditions.",
      link: "/",
    },
    {
      image: ServiceImgTwo,
      title: "Medical Treatment Assistance",
      description:
        "Provide financial assistance for medical treatments to those who cannot afford critical healthcare services.",
      link: "/",
    },
    {
      image: ServiceImgThree,
      title: "Helping Hands for Children",
      description:
        "Offer a helping hand to children by funding educational programs and providing access to quality learning.",
      link: "/",
    },
    {
      image: ServiceImgFour,
      title: "Inspiring Change Through Fundraising",
      description:
        "Inspire change by raising funds for initiatives that empower individuals and strengthen communities.",
      link: "/",
    },
    {
      image: ServiceImgFive,
      title: "Raising Funds for Child Education",
      description:
        "Raise funds to ensure that every child has access to education, fostering growth and opportunity.",
      link: "/",
    },
    {
      image: ServiceImgSix,
      title: "Education for Every Child",
      description:
        "Empower the next generation by supporting educational programs that provide children with the tools they need to succeed.",
      link: "/",
    },
  ],
  
  popularCauses: [
    {
      image: CausesImgOne,
      progress: 10,
      total: 1800,
      title: "Nutritious Meals for Rural Children",
      description: "Help provide healthy and nutritious meals to children in rural areas who are facing food insecurity.",
      nextStep: 500,
      link: "/",
    },
    {
      image: CausesImgTwo,
      progress: 40,
      total: 2500,
      title: "Clean Water for Rural Communities",
      description: "Support the installation of clean drinking water systems in villages lacking access to safe water.",
      nextStep: 800,
      link: "/",
    },
    {
      image: CausesImgThree,
      progress: 65,
      total: 3000,
      title: "Educational Support for Underprivileged Kids",
      description: "Contribute to educational programs that empower underprivileged children with knowledge and skills.",
      nextStep: 1200,
      link: "/",
    },
    {
      image: CausesImgFour,
      progress: 20,
      total: 1500,
      title: "Medical Assistance for Vulnerable Children",
      description: "Provide critical medical care to children who are in desperate need of treatment and healthcare.",
      nextStep: 600,
      link: "/",
    },
    {
      image: CausesImgFive,
      progress: 50,
      total: 2000,
      title: "Shelter for Homeless Families",
      description: "Help build safe and secure shelters for families who have lost their homes due to natural disasters or poverty.",
      nextStep: 700,
      link: "/",
    },
  ],
  
  counter: [
    {
      number: 1500,
      text: "Supporters Worldwide",
      icon: <GiPeaceDove size={50} color="var(--site-secondary-color)" />,
    },
    {
      number: 5000,
      text: "Books Distributed to Children",
      icon: <GiOpenBook size={50} color="var(--site-secondary-color)" />,
    },
    {
      number: 300,
      text: "Health Camps Conducted",
      icon: <GiHealthNormal size={50} color="var(--site-secondary-color)" />,
    },
    {
      number: 800,
      text: "Active Volunteers",
      icon: <FaHandsHelping size={50} color="var(--site-secondary-color)" />,
    },
  ],
  
  teamList: [
    {
      name: "Ethel Daley",
      designation: "Founder & CEO",
      image: TeamImgOne,
      socialLinks: [
        { link: "https://www.facebook.com", icon: <FaFacebook /> },
        { link: "https://www.twitter.com", icon: <FaTwitter /> },
        { link: "https://www.whatsapp.com", icon: <FaWhatsapp /> },
      ],
    },
    {
      name: "James Smith",
      designation: "Co-Founder & CTO",
      image: TeamImgTwo,
      socialLinks: [
        { link: "https://www.facebook.com", icon: <FaFacebook /> },
        { link: "https://www.twitter.com", icon: <FaTwitter /> },
        { link: "https://www.whatsapp.com", icon: <FaWhatsapp /> },
        { link: "https://www.linkedin.com", icon: <FaLinkedinIn /> },
      ],
    },
    {
      name: "Sarah Johnson",
      designation: "Project Manager",
      image: TeamImgThree,
      socialLinks: [
        { link: "https://www.facebook.com", icon: <FaFacebook /> },
        { link: "https://www.twitter.com", icon: <FaTwitter /> },
        { link: "https://www.instagram.com", icon: <FaInstagram /> },
        { link: "https://www.whatsapp.com", icon: <FaWhatsapp /> },
        { link: "https://www.linkedin.com", icon: <FaLinkedinIn /> },
      ],
    },
  ],
  testimonials: [
    {
      title: "Excellent communication and timely updates throughout our stay!",
      description: "The team’s dedication to keeping me informed with regular updates, including pictures and videos, truly enhanced my experience. Their commitment to clear communication and support was remarkable.",
      name: "Somalia D. Silva",
      designation: "Business Manager",
      authorImage: AuthorImgOne,
    },
    {
      title: "Exceptional service that surpassed all expectations!",
      description: "The team’s professionalism and attentive service were outstanding. They demonstrated a high level of care and detail that went above and beyond, making the entire process smooth and satisfactory.",
      name: "Johnathan M. Lee",
      designation: "Project Coordinator",
      authorImage: AuthorImgTwo,
    },
    {
      title: "Impressed by their dedication and quality of care!",
      description: "From start to finish, their service was impeccable. They kept me engaged and assured with their thorough approach and dedication, making sure every detail was attended to with care.",
      name: "Emma L. Williams",
      designation: "Marketing Director",
      authorImage: AuthorImgThree,
    },
    {
      title: "Outstanding service that consistently exceeds expectations!",
      description: "This team truly delivers on their promises. Their exceptional work ethic and commitment to client satisfaction make them stand out in a crowded field. Their dedication is truly unmatched.",
      name: "Michael R. Scott",
      designation: "CEO, Tech Innovators",
      authorImage: AuthorImgFour,
    },
  ],
  
  faqs: [
    {
      question: "Why is our cause so important?",
      content:
        "Our cause addresses critical issues affecting our community and beyond. Supporting our mission helps drive meaningful change, improve lives, and create a positive impact in the areas we serve.",
    },
    {
      question: "How can I contribute to your charity?",
      content:
        "You can contribute by making a donation, volunteering your time, or joining our events. Visit our 'Get Involved' page for more information on how you can participate and make a difference.",
    },
    {
      question: "How are my donations utilized?",
      content:
        "Donations directly support our programs and services, with a focus on efficiency and transparency. We allocate funds to maximize impact and provide detailed reports on our 'Financials' page for full transparency.",
    },
    {
      question: "What impact do your programs have?",
      content:
        "Our programs achieve significant results in areas like education, health, and community support. We regularly share updates and success stories to demonstrate the positive changes your support helps us achieve.",
    },
  ],
  
  blogs: [
    {
      image: BlogImgOne,
      date: "January 22, 2024",
      title: "New Initiatives to Enhance Animal Well-being",
      description:
        "Explore our latest efforts to improve the lives of animals through innovative projects and dedicated outreach.",
      link: "/",
    },
    {
      image: BlogImgTwo,
      date: "February 15, 2024",
      title: "The Impact of Your Donations: Success Stories",
      description:
        "See how your contributions are making a real difference in the lives of those we support. Discover success stories and the positive changes made possible by your generosity.",
      link: "/",
    },
  ],
  
  footerList: [
    {
      title: "Our Programs",
      list: [
        {
          text: "Food Distribution",
          link: "https://charityexample.com/food-distribution",
        },
        {
          text: "Education Support",
          link: "https://charityexample.com/education-support",
        },
        {
          text: "Healthcare Services",
          link: "https://charityexample.com/healthcare-services",
        },
        {
          text: "Disaster Relief",
          link: "https://charityexample.com/disaster-relief",
        },
        {
          text: "Environmental Protection",
          link: "https://charityexample.com/environmental-protection",
        },
      ],
    },
    {
      title: "Get Involved",
      list: [
        {
          text: "Donate",
          link: "https://charityexample.com/donate",
        },
        {
          text: "Volunteer",
          link: "https://charityexample.com/volunteer",
        },
        {
          text: "Fundraise",
          link: "https://charityexample.com/fundraise",
        },
        {
          text: "Corporate Partnerships",
          link: "https://charityexample.com/corporate-partnerships",
        },
        {
          text: "Leave a Legacy",
          link: "https://charityexample.com/leave-a-legacy",
        },
      ],
    },
  ],
}

export default data
