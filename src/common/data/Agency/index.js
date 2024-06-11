import React from "react"
//Icons
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"
import { GrGooglePlus } from "react-icons/gr"
//Image
import LogoImage from "../../assets/images/agency/icon/logo.png"
import digitalStrategyImg from "../../assets/images/agency/icon/icons.png"
import ClientOne from "../../assets/images/agency/clients/01.png"
import ClientTwo from "../../assets/images/agency/clients/02.png"
import ClientThree from "../../assets/images/agency/clients/03.png"
import ClientFour from "../../assets/images/agency/clients/04.png"

export const data = {
  icons: [
    {
      facebook: <FaFacebookF />,
      twitter: <FaTwitter />,
      linkedin: <FaLinkedinIn />,
      gplus: <GrGooglePlus />,
    },
  ],
  navbar: [
    { image: LogoImage },
    {
      navItems: [
        { title: "Home", link: "#" },
        { title: "About", link: "#" },
        { title: "Features", link: "#" },

        { title: "Testimonial", link: "#" },
        { title: "Contact", link: "#" },
      ],
    },
    { navbarButton: "Contact Us" },
  ],
  bestFeatured: [
    {
      img: digitalStrategyImg,
      title: "Digital Strategy",
      content:
        "Bibendum libero enim donec elementum inc eptos feugiat praesent parturient pote susp endisse. Dapibus eros sapien blandit nibher scelerisque ullamcorper",
    },
    {
      img: digitalStrategyImg,

      title: "Audience Analysis",
      content:
        "Aliquam euismod, nisi quis bibendum suscipit, risus nulla dapibus nisl, et dictum lorem arcu a turpis. Morbi consectetur urna libero, et fermentum massa gravida nec.",
    },
    {
      img: digitalStrategyImg,

      title: "Content Strategy",
      content:
        "Vivamus luctus magna quis bibendum. Ut convallis, nulla a lobortis condimentum, risus ante suscipit massa. Quisque cursus, metus vitae pharetra auctor.",
    },
    {
      img: digitalStrategyImg,

      title: "Social Media Engagement",
      content:
        "Facilisis volutpat est velit egestas dui id ornare arcu odio ut. Fusce id velit ut tortor pretium viverra suspendisse potenti. Arcu risus feugiat in ante metus dictum.",
    },
  ],
  ourClient: [
    { img: ClientOne, alt: "ClientImage" },
    { img: ClientTwo, alt: "ClientImage" },
    { img: ClientThree, alt: "ClientImage" },
    { img: ClientFour, alt: "ClientImage" },
    { img: ClientFour, alt: "ClientImage" },
    { img: ClientFour, alt: "ClientImage" },
    { img: ClientFour, alt: "ClientImage" },
    { img: ClientFour, alt: "ClientImage" },
  ],
  ourServices: [
    {
      title: "Website Pro",
      content:
        "We build professional responsive websites optimized for the most popular search engines.",
    },
    {
      title: "SEO Mastery",
      content:
        "Our SEO experts will help you achieve top rankings in search engines, driving more traffic to your site.",
    },
    {
      title: "Social Media Boost",
      content:
        "Enhance your social media presence with our tailored strategies designed to increase engagement and brand awareness.",
    },
    {
      title: "Content Creation",
      content:
        "We create high-quality content tailored to your audience, ensuring your message is clear and impactful.",
    },
    {
      title: "E-commerce Solutions",
      content:
        "Develop user-friendly e-commerce platforms that drive sales and enhance the shopping experience for your customers.",
    },

    {
      title: "Brand Strategy",
      content:
        "Develop a strong brand identity with our expert strategy services, ensuring your brand stands out in the market.",
    },
  ],
  testimonial: [
    {
      id: 1,
      content:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaaccusamus ipsum voluptates modi",
      name: "ALEX REGELMAN",
      designation: "CO-FOUNDER, COLABRIO",
      img: "../../assets/images/port-1.jpg",
    },
    {
      id: 2,
      content:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaaccusamus ipsum voluptates modi",
      name: "ALEX REGELMAN",
      designation: "CO-FOUNDER, COLABRIO",
      img: "../../assets/images/port-2.jpg",
    },
    {
      id: 3,
      content:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaaccusamus ipsum voluptates modi",
      name: "ALEX REGELMAN",
      designation: "CO-FOUNDER, COLABRIO",
      img: "../../assets/images/port-3.jpg",
    },
  ],
  pricing: [
    {
      id: 1,
      price: "$20.00",
      pricingType: "BASIC PACK",
      features: [
        "3 Full Courses",
        "Lifetime free support",
        "Upgrade options",
        "9 Days Time",
      ],
    },
    {
      id: 2,
      price: "$30.00",
      pricingType: "MEDIUM PACK",
      features: [
        "3 Full Courses",
        "Lifetime free support",
        "Upgrade options",
        "9 Days Time",
      ],
    },
    {
      id: 3,
      price: "$40.00",
      pricingType: "PREMIUM PACK",
      features: [
        "3 Full Courses",
        "Lifetime free support",
        "Upgrade options",
        "9 Days Time",
      ],
    },
  ],
  faqs: [
    {
      title: "01. How to get free immigration?",
      content:
        "Sed rhoncus facilisis purus, at accumsan purus sagittis vitae. Nullam acelit at eros imperdiet. Pellentesque sit.",
    },
    {
      title: "02. Which country is good for residents?",
      content:
        "Sed rhoncus facilisis purus, at accumsan purus sagittis vitae. Nullam acelit at eros imperdiet. Pellentesque sit.",
    },
    {
      title: "03. Canada study visa requirements?",
      content:
        "Sed rhoncus facilisis purus, at accumsan purus sagittis vitae. Nullam acelit at eros imperdiet. Pellentesque sit.",
    },
    {
      title: "04. How to get free immigration?",
      content:
        "Sed rhoncus facilisis purus, at accumsan purus sagittis vitae. Nullam acelit at eros imperdiet. Pellentesque sit.",
    },
  ],
  importantLinks:[
    {text: 'Privacy Policy', link: '#'},
    {text: 'Pricing', link: '#'},
    {text: 'Terms & Conditions', link: '#'},
    {text: 'Services', link: '#'},
  ],
}
