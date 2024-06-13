import React from "react"
//Icons
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaPinterestP,
  FaWhatsapp,
} from "react-icons/fa"
import { GrGooglePlus } from "react-icons/gr"
//Image
import LogoImage from "../../assets/images/agency/icon/logo.png"
import featuredImgOne from "../../assets/images/agency/icon/icons-one.png"
import featuredImgTwo from "../../assets/images/agency/icon/icons-two.png"
import featuredImgThree from "../../assets/images/agency/icon/icons-three.png"
import featuredImgFour from "../../assets/images/agency/icon/icons-four.png"
import ClientOne from "../../assets/images/agency/clients/partner-one.png"
import ClientTwo from "../../assets/images/agency/clients/partner-two.png"
import ClientThree from "../../assets/images/agency/clients/partner-three.png"
import ClientFour from "../../assets/images/agency/clients/partner-four.png"
import ClientFive from "../../assets/images/agency/clients/partner-five.png"
import ClientSix from "../../assets/images/agency/clients/partner-six.png"
import ClientSeven from "../../assets/images/agency/clients/partner-seven.png"
import ClientEight from "../../assets/images/agency/clients/partner-eight.png"
import Port1 from "../../assets/images/agency/what-clients-say/port-1.jpg"
import Port2 from "../../assets/images/agency/what-clients-say/port-2.jpg"
import Port3 from "../../assets/images/agency/what-clients-say/port-3.jpg"
import teamImgOne from "../../assets/images/agency/expandable/team-one.jpg"
import teamImgTwo from "../../assets/images/agency/expandable/team-two.jpg"
import teamImgThree from "../../assets/images/agency/expandable/team-three.jpg"
import teamImgFour from "../../assets/images/agency/expandable/team-four.jpg"
import SliderImage from "../../assets/images/agency/slider/slider-image-one.jpg"
import SliderImageTwo from "../../assets/images/agency/slider/slider-image-two.jpg"
import SliderImageThree from "../../assets/images/agency/slider/slider-image-three.jpg"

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
        {
          title: "Home",
          link: "#home",
          dropdownList: [
            { title: "First Post", link: "#" },
            { title: "Second Post", link: "#" },
            { title: "Third Post", link: "#" },
          ],
        },
        { title: "About", link: "#about" },
        { title: "Features", link: "#features" },

        { title: "Testimonial", link: "#testimonial" },
        {
          title: "Contact",
          link: "#contact",
          dropdownList: [
            { title: "First Contact", link: "#" },
            { title: "Second Contact", link: "#" },
            { title: "Third Contact", link: "#" },
          ],
        },
      ],
    },
    { navbarButton: "Contact Us" },
  ],
  bestFeatured: [
    {
      img: featuredImgOne,
      title: "Digital Strategy",
      content:
        "Bibendum libero enim donec elementum inc eptos feugiat praesent parturient pote susp endisse. Dapibus eros sapien blandit nibher scelerisque ullamcorper",
    },
    {
      img: featuredImgTwo,

      title: "Audience Analysis",
      content:
        "Aliquam euismod, nisi quis bibendum suscipit, risus nulla dapibus nisl, et dictum lorem arcu a turpis. Morbi consectetur urna libero, et fermentum massa gravida nec.",
    },
    {
      img: featuredImgThree,

      title: "Content Strategy",
      content:
        "Vivamus luctus magna quis bibendum. Ut convallis, nulla a lobortis condimentum, risus ante suscipit massa. Quisque cursus, metus vitae pharetra auctor.",
    },
    {
      img: featuredImgFour,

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
    { img: ClientFive, alt: "ClientImage" },
    { img: ClientSix, alt: "ClientImage" },
    { img: ClientSeven, alt: "ClientImage" },
    { img: ClientEight, alt: "ClientImage" },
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
      img: Port1,
    },
    {
      id: 2,
      content:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaaccusamus ipsum voluptates modi",
      name: "ALEX REGELMAN",
      designation: "CO-FOUNDER, COLABRIO",
      img: Port2,
    },
    {
      id: 3,
      content:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaaccusamus ipsum voluptates modi",
      name: "ALEX REGELMAN",
      designation: "CO-FOUNDER, COLABRIO",
      img: Port3,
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
  importantLinks: [
    { text: "Privacy Policy", link: "#" },
    { text: "Pricing", link: "#" },
    { text: "Terms & Conditions", link: "#" },
    { text: "Services", link: "#" },
  ],
  expandableImages: [
    {
      name: "Mitchek Johnson",
      image: teamImgOne,
      isExpanded: true,
      content:
        "Quisque id diam vel quam elementum. Mauris a diam maecenas sed enim ut. Tincidunt ornare massa eget egestas purus viverra. Ultrices eros  in cursus turpis massa tincidunt dui.",
      links: [
        {
          icon: <FaFacebookF />,
          link: "https://www.facebook.com",
          title: "facebook",
        },
        {
          icon: <FaTwitter />,
          link: "https://www.twitter.com",
          title: "twitter",
        },
        {
          icon: <FaPinterestP />,
          link: "https://www.Pinterest.com",
          title: "pinterest",
        },
        {
          icon: <FaWhatsapp />,
          link: "https://www.whatsapp.com",
          title: "whatsapp",
        },
        {
          icon: <FaLinkedinIn />,
          link: "https://www.linkedin.com",
          title: "linkedin",
        },
      ],
    },
    {
      image: teamImgTwo,
      isExpanded: false,
      name: "Elida Miles",

      content:
        "Quisque id diam vel quam elementum. Mauris a diam maecenas sed enim ut. Tincidunt ornare massa eget egestas purus viverra. Ultrices eros  in cursus turpis massa tincidunt dui.",
      links: [
        {
          icon: <FaFacebookF />,
          link: "https://www.facebook.com",
          title: "facebook",
        },
        {
          icon: <FaTwitter />,
          link: "https://www.twitter.com",
          title: "twitter",
        },
        {
          icon: <FaPinterestP />,
          link: "https://www.Pinterest.com",
          title: "pinterest",
        },
        {
          icon: <FaWhatsapp />,
          link: "https://www.whatsapp.com",
          title: "whatsapp",
        },
        {
          icon: <FaLinkedinIn />,
          link: "https://www.linkedin.com",
          title: "linkedin",
        },
      ],
    },
    {
      image: teamImgThree,
      isExpanded: false,
      name: "Thomas Davis",
      content:
        "Quisque id diam vel quam elementum. Mauris a diam maecenas sed enim ut. Tincidunt ornare massa eget egestas purus viverra. Ultrices eros  in cursus turpis massa tincidunt dui.",
      links: [
        {
          icon: <FaFacebookF />,
          link: "https://www.facebook.com",
          title: "facebook",
        },
        {
          icon: <FaTwitter />,
          link: "https://www.twitter.com",
          title: "twitter",
        },
        {
          icon: <FaPinterestP />,
          link: "https://www.Pinterest.com",
          title: "pinterest",
        },
        {
          icon: <FaWhatsapp />,
          link: "https://www.whatsapp.com",
          title: "whatsapp",
        },
        {
          icon: <FaLinkedinIn />,
          link: "https://www.linkedin.com",
          title: "linkedin",
        },
      ],
    },
    {
      image: teamImgFour,
      isExpanded: false,
      name: "Billie Watson",
      content:
        "Quisque id diam vel quam elementum. Mauris a diam maecenas sed enim ut. Tincidunt ornare massa eget egestas purus viverra. Ultrices eros  in cursus turpis massa tincidunt dui.",
      links: [
        {
          icon: <FaFacebookF />,
          link: "https://www.facebook.com",
          title: "facebook",
        },
        {
          icon: <FaTwitter />,
          link: "https://www.twitter.com",
          title: "twitter",
        },
        {
          icon: <FaPinterestP />,
          link: "https://www.Pinterest.com",
          title: "pinterest",
        },
        {
          icon: <FaWhatsapp />,
          link: "https://www.whatsapp.com",
          title: "whatsapp",
        },
        {
          icon: <FaLinkedinIn />,
          link: "https://www.linkedin.com",
          title: "linkedin",
        },
      ],
    },
  ],
  headerBanner: [
    {
      semiTitle: "Solutions for your businesses",
      title: "IT Solutions <br/><span>& </span>Technology",
      content:
        "There are many of passages of lorem Ipsum, but the majori have</br> suffered alteration in some form.",
      image: SliderImage,
    },
    {
      semiTitle: "Expert Business Guidance",
      title: "Business Consulting <br/><span>& </span>Strategy",
      content:
        "Expert guidance for business growth, with customized strategies</br> to maximize efficiency and profitability.",
      image: SliderImageTwo,
    },
    {
      semiTitle: "Boost Your Online Presence",
      title: "Digital Marketing <br/><span>& </span>SEO",
      content:
        "Increase your online presence with tailored digital marketing</br> campaigns and effective SEO techniques.",
      image: SliderImageThree,
    },
  ],
}
