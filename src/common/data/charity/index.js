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
      subTitle: "Transforming Lives Together",
      title: "Inspire Hope, Create Change",
      description:
        "Be a part of a movement that empowers communities and transforms lives. Your support can spark lasting change and inspire hope where it's needed most.",
      image: BannerImgOne,
      link: "/",
    },
    {
      subTitle: "Community Health Initiatives",
      title: "Promote Health & Wellness",
      description:
        "Support our efforts to bring essential healthcare services to underserved communities. Your contribution can save lives and improve health outcomes.",
      image: BannerImgTwo,
      link: "/",
    },
    {
      subTitle: "Environmental Conservation",
      title: "Protect Our Planet",
      description:
        "Get involved in our conservation projects aimed at preserving natural habitats and reducing carbon footprints. Together, we can create a sustainable future.",
      image: BannerImgThree,
      link: "/",
    },
    {
      subTitle: "Disaster Relief Fund",
      title: "Help Rebuild Lives",
      description:
        "Provide immediate aid and long-term support to those affected by natural disasters. Your generosity can offer hope and recovery to those in need.",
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
      description:
        "Help provide healthy and nutritious meals to children in rural areas who are facing food insecurity.",
      nextStep: 500,
      link: "/",
    },
    {
      image: CausesImgTwo,
      progress: 40,
      total: 2500,
      title: "Clean Water for Rural Communities",
      description:
        "Support the installation of clean drinking water systems in villages lacking access to safe water.",
      nextStep: 800,
      link: "/",
    },
    {
      image: CausesImgThree,
      progress: 65,
      total: 3000,
      title: "Educational Support for Underprivileged Kids",
      description:
        "Contribute to educational programs that empower underprivileged children with knowledge and skills.",
      nextStep: 1200,
      link: "/",
    },
    {
      image: CausesImgFour,
      progress: 20,
      total: 1500,
      title: "Medical Assistance for Vulnerable Children",
      description:
        "Provide critical medical care to children who are in desperate need of treatment and healthcare.",
      nextStep: 600,
      link: "/",
    },
    {
      image: CausesImgFive,
      progress: 50,
      total: 2000,
      title: "Shelter for Homeless Families",
      description:
        "Help build safe and secure shelters for families who have lost their homes due to natural disasters or poverty.",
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
      designation: "Leadership/Executive Team",
      image: TeamImgOne,
      socialLinks: [
        { link: "https://www.facebook.com", icon: <FaFacebook /> },
        { link: "https://www.twitter.com", icon: <FaTwitter /> },
        { link: "https://www.whatsapp.com", icon: <FaWhatsapp /> },
      ],
    },
    {
      name: "James Smith",
      designation: "Human Resources Team",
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
      designation: "Volunteer Coordination Team",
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
      title: "Truly compassionate and responsive support at every step",
      description:
        "The team’s strategic planning and coordination made all the difference. Their ability to manage complex tasks while keeping everyone informed ensured that our project was a resounding success.",
      name: "David M. Thompson",
      designation: "Project Coordinator",
      authorImage: AuthorImgOne,
    },
    {
      title: "Outstanding care and attention to every detail",
      description:
        "Their deep connection with the community and attention to the unique needs of each individual truly impressed me. They worked tirelessly to create meaningful change, and their dedication was inspiring.",
      name: "Emily R. Carter",
      designation: "Community Advocate",
      authorImage: AuthorImgTwo,
    },
    {
      title: "Exceptional dedication and a genuine passion for helping",
      description:
        "The team's empathetic approach and understanding of social challenges were exceptional. They provided crucial support and resources that made a significant difference in the lives of those we served.",
      name: "Michael S. Rivera",
      designation: "Social Worker",
      authorImage: AuthorImgThree,
    },
    {
      title: "Professional and heartfelt service from start to finish",
      description:
        "The team’s commitment to our mission was evident in every interaction. Their expertise and passion for making a difference helped us reach new heights and expand our impact.",
      name: "Sarah L. Williams",
      designation: "Nonprofit Director",
      authorImage: AuthorImgFour,
    },
  ],

  faqs: [
    {
      question: "How can I make a donation?",
      content:
        "You can make a donation through our website by clicking the Donate button. We accept various payment methods, including credit/debit cards and PayPal. For larger donations or to discuss specific giving options, please contact us directly.",
    },
    {
      question: "How can I stay updated on your activities and impact?",
      content:
        "To stay informed, subscribe to our newsletter, follow us on social media, and regularly check our blog for updates and success stories. We also share regular impact reports and updates on our website.",
    },
    {
      question: "How can I get updates?",
      content:
        "Subscribe to our newsletter and follow us on social media. Check our blog for the latest news and impact stories.",
    },
    {
      question: "How are event funds used?",
      content:
        "Funds from events support specific programs and initiatives. Detailed allocations are included in our financial reports.",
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
