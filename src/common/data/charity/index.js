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
  FaFacebookF,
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
      subTitle: "Non Profit Charity Fundation",
      title: "Raise Your Hands for Educations",
      description:
        "Being an overt behavior, student hand-raising might, therefore, provide relevant diagnostic information about whether students",
      image: BannerImgOne,
      link: "/",
    },
    {
      subTitle: "Non Profit Charity Fundation",
      title: "Hunger is stalking the globe",
      description:
        "Hundreds of thousands of children experiencing or witnessing assault",
      image: BannerImgTwo,
      link: "/",
    },
    {
      subTitle: "Non Profit Charity Fundation",
      title: "Raise Your Hands for Educations",
      description:
        "Being an overt behavior, student hand-raising might, therefore, provide relevant diagnostic information about whether students",
      image: BannerImgThree,
      link: "/",
    },
    {
      subTitle: "Non Profit Charity Fundation",
      title: "Raise Your Hands for Educations",
      description:
        "Being an overt behavior, student hand-raising might, therefore, provide relevant diagnostic information about whether students",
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
      title: "Fund Poor Raised",
      description:
        "Support communities in need by providing essential resources and education to improve living conditions.",
      link: "/",
    },
    {
      image: ServiceImgTwo,
      title: "Money This Treatment",
      description:
        "Provide financial assistance for medical treatments to those who cannot afford critical healthcare services.",
      link: "/",
    },
    {
      image: ServiceImgThree,
      title: "Fund Hand Children",
      description:
        "Offer a helping hand to children in need by funding educational programs and providing access to quality learning.",
      link: "/",
    },
    {
      image: ServiceImgFour,
      title: "Inspire Help Raised",
      description:
        "Inspire change by raising funds for initiatives that empower individuals and strengthen communities.",
      link: "/",
    },
    {
      image: ServiceImgFive,
      title: "Child Education Raised",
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
      title: "Feed Nutritious Meals to a Poor Rural Child",
      nextStep: 500,
      link: "/",
    },
    {
      image: CausesImgTwo,
      progress: 40,
      total: 2500,
      title: "Provide Clean Drinking Water to a Village",
      nextStep: 800,
      link: "/",
    },
    {
      image: CausesImgThree,
      progress: 65,
      total: 3000,
      title: "Support Education for Underprivileged Children",
      nextStep: 1200,
      link: "/",
    },
    {
      image: CausesImgFour,
      progress: 20,
      total: 1500,
      title: "Fund Medical Care for a Child in Need",
      nextStep: 600,
      link: "/",
    },
    {
      image: CausesImgFive,
      progress: 50,
      total: 2000,
      title: "Build a Shelter for Homeless Families",
      nextStep: 700,
      link: "/",
    },
  ],
  counter: [
    {
      number: 30,
      text: "No of supporters",
      icon: <GiPeaceDove size={50} color="var(--site-secondary-color)" />,
    },
    {
      number: 120,
      text: "Books Distributed",
      icon: <GiOpenBook size={50} color="var(--site-secondary-color)" />,
    },
    {
      number: 200,
      text: "Health Camps Organized",
      icon: <GiHealthNormal size={50} color="var(--site-secondary-color)" />,
    },
    {
      number: 50,
      text: "Volunteers Engaged",
      icon: <FaHandsHelping size={50} color="var(--site-secondary-color)" />,
    },
  ],
  teamList: [
    {
      name: "Ethel Daley",
      designation: "Founder",
      image: TeamImgOne,
      socialLinks: [
        { link: "https://www.facebook.com", icon: <FaFacebookF /> },
        { link: "https://www.twitter.com", icon: <FaTwitter /> },
        { link: "https://www.whatsapp.com", icon: <FaWhatsapp /> },
      ],
    },
    {
      name: "James Smith",
      designation: "Co-Founder",
      image: TeamImgTwo,
      socialLinks: [
        { link: "https://www.facebook.com", icon: <FaFacebookF /> },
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
        { link: "https://www.facebook.com", icon: <FaFacebookF /> },
        { link: "https://www.twitter.com", icon: <FaTwitter /> },
        { link: "https://www.instagram.com", icon: <FaInstagram /> },
        { link: "https://www.whatsapp.com", icon: <FaWhatsapp /> },
        { link: "https://www.linkedin.com", icon: <FaLinkedinIn /> },
      ],
    },
  ],
  testimonials: [
    {
      title:
        "She is easy communicating with me and sent me many pics and videos during the stay !!",
      description:
        "On the other hand denounce righteous indignation and dislike men who beguile and demoralize charms pleasure the moment blinded desire cannot foresee pain and trouble that are bound to ensue.",
      name: "Somalia D. Silva",
      designation: "Business Manager",
      authorImage: AuthorImgOne,
    },
    {
      title:
        "The team exceeded my expectations, providing excellent service and communication!",
      description:
        "Far from the negative opinions, I found this service to be extremely professional and caring. Their attention to detail and commitment to customer satisfaction is truly commendable.",
      name: "Johnathan M. Lee",
      designation: "Project Coordinator",
      authorImage: AuthorImgTwo,
    },
    {
      title:
        "I was thoroughly impressed by the level of dedication and care provided!",
      description:
        "It is a long-established fact that a reader will be distracted by the readable content of a page. But their service kept me fully engaged and confident in their abilities throughout.",
      name: "Emma L. Williams",
      designation: "Marketing Director",
      authorImage: AuthorImgThree,
    },
    {
      title:
        "Their service is second to none, and they really go above and beyond to satisfy their clients!",
      description:
        "In a world where many promise and few deliver, this team stands out by always keeping their promises. Their work ethic and dedication are simply unmatched.",
      name: "Michael R. Scott",
      designation: "CEO, Tech Innovators",
      authorImage: AuthorImgFour,
    },
  ],
  faqs: [
    {
      question: "Why is our cause important?",
      content:
        "Our cause is crucial because it addresses pressing issues that impact our community and beyond. By supporting our mission, you contribute to meaningful change and help improve lives.",
    },
    {
      question: "How can I get involved with your charity?",
      content:
        "You can get involved by donating, volunteering, or participating in our events. Visit our 'Get Involved' page for more details on how you can make a difference.",
    },
    {
      question: "How are donations used?",
      content:
        "Donations are used directly to support our programs and services. We ensure that funds are allocated efficiently to maximize impact and transparency. For a detailed breakdown, visit our 'Financials' page.",
    },
    {
      question: "What is the impact of your programs?",
      content:
        "Our programs have made significant strides in areas such as education, health, and community support. We provide regular updates and reports to showcase the positive changes and successes achieved through your support.",
    },
  ],
  blogs: [
    {
      image: BlogImgOne,
      date: "January 22, 2024",
      title: "Pets Charity's Latest Initiatives for Animal Well-being!",
      description:
        "Learn about our projects and initiatives aimed at making a positive impact on animal welfare.",
      link: "/",
    },
    {
      image: BlogImgTwo,

      date: "February 15, 2024",
      title: "How Your Donations Are Changing Lives",
      description:
        "Discover the tangible effects of your generosity and how your contributions are making a difference in our community.",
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
