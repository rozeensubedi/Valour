import React from "react"
//Icons
import {
  FaFacebook,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaPinterestP,
  FaWhatsapp,
} from "react-icons/fa"
import { GrGooglePlus } from "react-icons/gr"
//Image
import LogoImage from "../../assets/images/agency/icon/logo.webp"
import featuredImgOne from "../../assets/images/agency/icon/icons-one.webp"
import featuredImgTwo from "../../assets/images/agency/icon/icons-two.webp"
import featuredImgThree from "../../assets/images/agency/icon/icons-three.webp"
import featuredImgFour from "../../assets/images/agency/icon/icons-four.webp"
import ClientOne from "../../assets/images/agency/clients/partner-one.webp"
import ClientTwo from "../../assets/images/agency/clients/partner-two.webp"
import ClientThree from "../../assets/images/agency/clients/partner-three.webp"
import ClientFour from "../../assets/images/agency/clients/partner-four.webp"
import ClientFive from "../../assets/images/agency/clients/partner-five.webp"
import ClientSix from "../../assets/images/agency/clients/partner-six.webp"
import ClientSeven from "../../assets/images/agency/clients/partner-seven.webp"
import ClientEight from "../../assets/images/agency/clients/partner-eight.webp"
import Port1 from "../../assets/images/agency/what-clients-say/port-1.webp"
import Port2 from "../../assets/images/agency/what-clients-say/port-2.webp"
import Port3 from "../../assets/images/agency/what-clients-say/port-3.webp"
import teamImgOne from "../../assets/images/agency/expandable/team-one.webp"
import teamImgTwo from "../../assets/images/agency/expandable/team-two.webp"
import teamImgThree from "../../assets/images/agency/expandable/team-three.webp"
import teamImgFour from "../../assets/images/agency/expandable/team-four.webp"
import SliderImage from "../../assets/images/agency/slider/slider-image-one.webp"
import SliderImageTwo from "../../assets/images/agency/slider/slider-image-two.webp"
import SliderImageThree from "../../assets/images/agency/slider/slider-image-three.webp"

export const data = {
  socialLinks:[
    {
      icon: <FaFacebook/>, 
      link: 'https://www.facebook.com',
      text: 'facebook'
    },
    {
      icon: <FaTwitter/>, 
      link: 'https://www.twitter.com',
      text: 'twitter'

    },
    {
      icon: <FaInstagram/>, 
      link: 'https://www.instagram.com',
      text: 'Instagram'
    },
    
  ],
  
  navbar: [
    { image: LogoImage },
    {
      navItems: [
        {
          title: "Home",
          link: "#home",
        },
        { title: "About", link: "#about" },
        { title: "Features", link: "#features" },

        { title: "Testimonial", link: "#testimonial" },
        {
          title: "Contact",
          link: "#contact",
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
      "We craft comprehensive digital strategies that drive business growth and enhance online presence. Our approach integrates market research, data analysis, and targeted campaigns to achieve measurable results.",
    },
    {
      img: featuredImgTwo,

      title: "Audience Analysis",
    content:
      "Our audience analysis services help you understand your target market's behavior, preferences, and needs. By leveraging advanced analytics and segmentation, we tailor strategies to effectively reach and engage your audience.",
    },
    {
      img: featuredImgThree,

      title: "Content Strategy",
    content:
      "We develop robust content strategies that align with your business goals and resonate with your audience. From content creation to distribution, we ensure your message is impactful and consistent across all channels.",
    },
    {
      img: featuredImgFour,

      title: "Social Media Engagement",
      content:
        "Our social media engagement strategies boost your brand’s visibility and foster meaningful interactions with your audience. We utilize data-driven tactics to create compelling content and manage your social media presence effectively.",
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
      title: "Professional Website Design",
      content:
        "We craft stunning, responsive websites optimized for search engines to enhance your online presence.",
    },
    {
      title: "Expert SEO Services",
      content:
        "Our SEO specialists work to improve your search engine rankings, driving more organic traffic to your site.",
    },
    {
      title: "Social Media Management",
      content:
        "Boost your social media engagement with our customized strategies that elevate your brand's visibility and interaction.",
    },
    {
      title: "High-Impact Content Creation",
      content:
        "We produce compelling content tailored to your audience, ensuring your messaging is effective and engaging.",
    },
    {
      title: "E-commerce Development",
      content:
        "Create seamless, user-friendly e-commerce platforms that increase sales and deliver an exceptional shopping experience.",
    },
    {
      title: "Strategic Brand Development",
      content:
        "Build a distinct and powerful brand identity with our strategic services, helping your brand stand out in a competitive market.",
    },
  ],
  testimonial: [
    {
      id: 1,
      content:
        "The website development services provided were exceptional. Our site is now more user-friendly and visually appealing, thanks to their expertise.",
      name: "Jessica Miller",
      designation: "CEO, Tech Innovators",
      img: Port1,
    },
    {
      id: 2,
      content:
        "The team delivered a top-notch website that exceeded our expectations. Their attention to detail and commitment to quality are truly impressive.",
      name: "Michael Brown",
      designation: "CTO, Future Solutions",
      img: Port2,
    },
    {
      id: 3,
      content:
        "Working with this agency has been a game-changer for our online presence. They transformed our ideas into a stunning and functional website.",
      name: "Sarah Johnson",
      designation: "Marketing Director, BrightTech",
      img: Port3,
    },
  ],
  
  pricing: [
    {
      id: 1,
      price: "$500.00",
      pricingType: "STARTER PACKAGE",
      features: [
        "Basic Website Design",
        "Mobile Optimization",
        "1 Month Free Support",
        "2 Weeks Delivery Time",
      ],
    },
    {
      id: 2,
      price: "$1,000.00",
      pricingType: "STANDARD PACKAGE",
      features: [
        "Custom Website Design",
        "SEO Optimization",
        "3 Months Free Support",
        "4 Weeks Delivery Time",
      ],
    },
    {
      id: 3,
      price: "$2,000.00",
      pricingType: "PREMIUM PACKAGE",
      features: [
        "Advanced Website Design",
        "SEO & Performance Optimization",
        "6 Months Free Support",
        "6 Weeks Delivery Time",
      ],
    },
  ],
  faqs: [
    {
      title: "01. What is included in your basic website development package?",
      content:
        "Our basic package includes a professional website design with up to 5 pages, mobile optimization, and 1 month of free support. It’s ideal for small businesses looking to establish an online presence.",
    },
    {
      title: "02. How long does it take to complete a website?",
      content:
        "The time required depends on the package you choose and the complexity of your website. Typically, our basic package takes around 2 weeks, while more comprehensive projects may take up to 6 weeks.",
    },
    {
      title: "03. Do you offer SEO services?",
      content:
        "Yes, our standard and premium packages include SEO optimization to help improve your website's visibility in search engines. This includes keyword research, on-page SEO, and performance enhancements.",
    },
    {
      title: "04. Can I make updates to my website after it's launched?",
      content:
        "Absolutely! You will have access to a content management system (CMS) that allows you to make updates and changes to your website easily. We also offer ongoing support and maintenance services if needed.",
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
      name: "Daniel Green",
      image: teamImgOne,
      isExpanded: true,
      content:
        "Daniel Green is our lead developer with a passion for crafting seamless and dynamic web experiences. With expertise in both front-end and back-end technologies, he ensures that every project is both visually appealing and highly functional.",
      links: [
        {
          icon: <FaFacebook />,
          link: "https://www.facebook.com/emilycarterdev",
          title: "Facebook",
        },
        {
          icon: <FaTwitter />,
          link: "https://www.twitter.com/emilycarterdev",
          title: "Twitter",
        },
        {
          icon: <FaPinterestP />,
          link: "https://www.pinterest.com/emilycarterdev",
          title: "Pinterest",
        },
        {
          icon: <FaWhatsapp />,
          link: "https://www.whatsapp.com/emilycarterdev",
          title: "WhatsApp",
        },
        {
          icon: <FaLinkedinIn />,
          link: "https://www.linkedin.com/in/emilycarterdev",
          title: "LinkedIn",
        },
      ],
    },
    {
      image: teamImgTwo,
      isExpanded: false,
      name: "Emily Carter",
      content:
        "Emily Carter is our UX/UI designer who specializes in creating intuitive and engaging user interfaces. Her focus is on understanding user behavior and designing experiences that not only meet but exceed client expectations.",
      links: [
        {
          icon: <FaFacebook />,
          link: "https://www.facebook.com/danielgreendesign",
          title: "Facebook",
        },
        {
          icon: <FaTwitter />,
          link: "https://www.twitter.com/danielgreendesign",
          title: "Twitter",
        },
        {
          icon: <FaPinterestP />,
          link: "https://www.pinterest.com/danielgreendesign",
          title: "Pinterest",
        },
        {
          icon: <FaWhatsapp />,
          link: "https://www.whatsapp.com/danielgreendesign",
          title: "WhatsApp",
        },
        {
          icon: <FaLinkedinIn />,
          link: "https://www.linkedin.com/in/danielgreendesign",
          title: "LinkedIn",
        },
      ],
    },
    {
      image: teamImgThree,
      isExpanded: false,
      name: "Liam Roberts",
      content:
        "Liam Roberts is our digital marketing strategist. He excels in developing effective marketing campaigns that drive traffic and engagement. Her expertise in SEO, social media, and content strategy helps our clients reach their target audiences effectively.",
      links: [
        {
          icon: <FaFacebook />,
          link: "https://www.facebook.com/sophiamartinezmarketing",
          title: "Facebook",
        },
        {
          icon: <FaTwitter />,
          link: "https://www.twitter.com/sophiamartinezmarketing",
          title: "Twitter",
        },
        {
          icon: <FaPinterestP />,
          link: "https://www.pinterest.com/sophiamartinezmarketing",
          title: "Pinterest",
        },
        {
          icon: <FaWhatsapp />,
          link: "https://www.whatsapp.com/sophiamartinezmarketing",
          title: "WhatsApp",
        },
        {
          icon: <FaLinkedinIn />,
          link: "https://www.linkedin.com/in/sophiamartinezmarketing",
          title: "LinkedIn",
        },
      ],
    },
    {
      image: teamImgFour,
      isExpanded: false,
      name: "Sophia Martinez",
      content:
        "Sophia Martinez is our front-end developer who brings designs to life with clean, efficient code. Her skills in JavaScript, React, and responsive design ensure that our websites not only look great but also function flawlessly across all devices.",
      links: [
        {
          icon: <FaFacebook />,
          link: "https://www.facebook.com/liamrobertsdev",
          title: "Facebook",
        },
        {
          icon: <FaTwitter />,
          link: "https://www.twitter.com/liamrobertsdev",
          title: "Twitter",
        },
        {
          icon: <FaPinterestP />,
          link: "https://www.pinterest.com/liamrobertsdev",
          title: "Pinterest",
        },
        {
          icon: <FaWhatsapp />,
          link: "https://www.whatsapp.com/liamrobertsdev",
          title: "WhatsApp",
        },
        {
          icon: <FaLinkedinIn />,
          link: "https://www.linkedin.com/in/liamrobertsdev",
          title: "LinkedIn",
        },
      ],
    },
  ],
  headerBanner: [
    {
      semiTitle: "Innovative Web Solutions",
      title: "Custom Web Design <br/><span>& </span>Development",
      content:
        "Transform your online presence with our tailored web design and development services, crafted to meet your unique business needs.</br> Experience cutting-edge technology and creative design.",
      image: SliderImage,
    },
    {
      semiTitle: "Strategic Digital Growth",
      title: "Digital Strategy <br/><span>& </span>Consulting",
      content:
        "Gain a competitive edge with our expert digital strategy consulting. We provide insights and solutions to enhance your online visibility and drive business growth.</br> Let us guide you to success.",
      image: SliderImageTwo,
    },
    {
      semiTitle: "Maximize Your Reach",
      title: "SEO & Online Marketing <br/><span>& </span>Services",
      content:
        "Boost your website's ranking and attract more visitors with our comprehensive SEO and online marketing services. We tailor strategies to meet your goals and grow your brand.</br> Achieve measurable results with us.",
      image: SliderImageThree,
    },
  ]
}
