import { BsCurrencyBitcoin } from "react-icons/bs"
import { SiEthereum, SiRipple, SiSolana, SiTether } from "react-icons/si"
import {
  FaAirbnb,
  FaBitcoin,
  FaEthereum,
  FaHillAvalanche,
  FaLitecoinSign,
  FaPinterest,
  FaRegCalendarDays,
} from "react-icons/fa6"
import {
  FaFacebook,
  FaTwitter,
  FaLinkedinIn,
  FaPinterestP,
  FaPlus,
  FaRegAddressCard,
  FaPhoneAlt,
} from "react-icons/fa"
import React from "react"
import BannerImg from "../../assets/images/crypto/banner/banner-image.webp"
import LogoImg from "../../assets/images/crypto/header/logo.webp"
import { RiXrpLine } from "react-icons/ri"
import PartnerImgOne from "../../assets/images/crypto/partners/partner-image-one.webp"
import PartnerImgTwo from "../../assets/images/crypto/partners/partner-image-two.webp"
import PartnerImgThree from "../../assets/images/crypto/partners/partner-image-three.webp"
import PartnerImgFour from "../../assets/images/crypto/partners/partner-image-four.webp"
import PartnerImgFive from "../../assets/images/crypto/partners/partner-image-five.webp"
import GooglePlay from "../../assets/images/crypto/our-app/google-play.svg"
import AndroidImage from "../../assets/images/crypto/our-app/android.svg"
import AppStoreImage from "../../assets/images/crypto/our-app/app-store.svg"
import WindowsImage from "../../assets/images/crypto/our-app/windows.svg"
import ContainerOne from "../../assets/images/crypto/get-started/started-image-one.webp"
import ContainerTwo from "../../assets/images/crypto/get-started/started-image-two.webp"
import ContainerThree from "../../assets/images/crypto/get-started/started-image-three.webp"

import TeamOne from "../../assets/images/crypto/team/team-image-one.webp"
import TeamTwo from "../../assets/images/crypto/team/team-image-two.webp"
import TeamThree from "../../assets/images/crypto/team/team-image-three.webp"
import TeamFour from "../../assets/images/crypto/team/team-image-four.webp"
import TeamFive from "../../assets/images/crypto/team/team-image-five.webp"
import TeamSix from "../../assets/images/crypto/team/team-image-six.webp"
import TeamSeven from "../../assets/images/crypto/team/team-image-seven.webp"
import TeamEight from "../../assets/images/crypto/team/team-image-eight.webp"
import { FiMinus } from "react-icons/fi"
import EventOne from "../../assets/images/crypto/events/event-image-one.webp"
import EventTwo from "../../assets/images/crypto/events/event-image-two.webp"
import EventThree from "../../assets/images/crypto/events/event-image-three.webp"

import GraphDownImage from "../../assets/images/crypto/market-update/graph-down.webp"
import GraphUpImage from "../../assets/images/crypto/market-update/graph-up.webp"

const data = {
  navList: [
    { title: "Home", link: "#home" },
    { title: "Roadmap", link: "#roadmap" },
    { title: "Team", link: "#team" },
    { title: "FAQ", link: "#faq" },
  ],
  siteButton: [
    { link: "/", content: "BUY TOKENS -25% OFF" },
    { link: "/", content: "WHITEPAPER" },
  ],
  cryptoLogo: [
    { icon: <BsCurrencyBitcoin size={25} />, text: "Bitcoin" },
    { icon: <SiEthereum size={25} />, text: "Ethereum" },
    { icon: <FaLitecoinSign size={25} />, text: "Litecoin" },
    { icon: <SiRipple size={20} />, text: "Ripple" },
  ],
  bannerImage: BannerImg,
  LogoImage: LogoImg,

  aboutItems: [
    "Blockchain Strategy",
    "ICO Progress",
    "Financial Services",
    "Smart Contracts Development",
    "Cryptocurrency Consulting",
    "Regulatory Compliance",
  ],
  tableItems: [
    {
      coinName: "Bitcoin",
      coinSubName: "BTC",
      coinLink: "/",
      coinIcon: <FaBitcoin size={20} color="#f7931a" />,
      lastPrice: "$56,623.54",
      percentage: "+1.45%",
      marketCap: "$880,423,640,582",
      graph: GraphUpImage,
    },
    {
      coinName: "Ethereum",
      coinSubName: "ETH",
      coinLink: "/",
      coinIcon: <FaEthereum size={20} color="#555abe" />,
      lastPrice: "$56,623.54",
      percentage: "-5.12%",
      marketCap: "$880,423,640,582",
      graph: GraphDownImage,
    },
    {
      coinName: "BNB",
      coinSubName: "BNB/UDS",
      coinLink: "/",
      coinIcon: <FaAirbnb size={20} color="#eed671" />,
      lastPrice: "$56,623.54",
      percentage: "-3.75%",
      marketCap: "$880,423,640,582",
      graph: GraphDownImage,
    },
    {
      coinName: "Tether",
      coinSubName: "USDT/USD",
      coinLink: "/",
      coinIcon: <SiTether size={20} color="#1ba27a" />,
      lastPrice: "$56,623.54",
      percentage: "+1.45%",
      marketCap: "$880,423,640,582",
      graph: GraphUpImage,
    },
    {
      coinName: "Solana",
      coinSubName: "SOL",
      coinLink: "/",
      coinIcon: <SiSolana size={20} color="#555abe" />,
      lastPrice: "$56,623.54",
      percentage: "+1.45%",
      marketCap: "$880,423,640,582",
      graph: GraphUpImage,
    },
    {
      coinName: "XRP",
      coinSubName: "XRP",
      coinLink: "/",
      coinIcon: <RiXrpLine size={20} color="#f7931a" />,
      lastPrice: "$56,623.54",
      percentage: "-2.22%",
      marketCap: "$880,423,640,582",
      graph: GraphDownImage,
    },
    {
      coinName: "Cardano",
      coinSubName: "ADA",
      coinLink: "/",
      coinIcon: <SiRipple size={20} color="#ffde50" />,
      lastPrice: "$56,623.54",
      percentage: "+0.8%",
      marketCap: "$880,423,640,582",
      graph: GraphUpImage,
    },
    {
      coinName: "Avalanche",
      coinSubName: "AVAX",
      coinLink: "/",
      coinIcon: <FaHillAvalanche size={20} color="#555abe" />,
      lastPrice: "$56,623.54",
      percentage: "+1.41%",
      marketCap: "$880,423,640,582",
      graph: GraphUpImage,
    },
  ],
  introList: [
    {
      title: "View on real-time cryptocurrency prices",
      content:
        "Experience a variety of trading on Bitcost. You can use various types of coin transactions such as Spot Trade, Futures Trade, P2P, Staking, Mining, and margin.",
    },
    {
      title: "Secure Wallet Integration",
      content:
        "Easily integrate your secure cryptocurrency wallets for seamless transactions and trading. Stay safe with our advanced encryption and security protocols.",
    },
  ],
  ourPartners: [
    PartnerImgOne,
    PartnerImgTwo,
    PartnerImgThree,
    PartnerImgFour,
    PartnerImgFive,
    PartnerImgOne,
    PartnerImgTwo,
  ],
  tokenSaleList: [
    "Investment Opportunity",
    "Token Allocation Details",
    "Roadmap and Milestones",
    "Whitelist Registration",
    "Early Bird Discounts",
    "Staking Rewards and Benefits",
  ],
  ourAppFeatures: [
    {
      title: "Real-time Cryptocurrency Prices",
      content: `The app provides real-time updates on cryptocurrency prices,
                allowing users to track the value of their favorite digital
                assets and make informed trading decisions.`,
    },
    {
      title: "Secure Wallet Integration",
      content: `Easily connect and manage your cryptocurrency wallets within the app.
                Our platform ensures the highest level of security with advanced encryption
                to protect your digital assets.`,
    },
    {
      title: "Advanced Trading Tools",
      content: `Utilize a suite of powerful trading tools, including chart analysis,
                automated trading strategies, and real-time market alerts to maximize
                your trading efficiency and success.`,
    },
    {
      title: "Comprehensive Transaction History",
      content: `Access detailed records of all your transactions, trades, and transfers
                within the app. Easily track your financial activities and generate reports
                for better financial management.`,
    },
  ],
  appsLogo: [
    { image: GooglePlay, text: "Google Play" },
    { image: AndroidImage, text: "Android" },
    { image: AppStoreImage, text: "App Store" },
    { image: WindowsImage, text: "Windows" },
  ],
  getStartedSteps: [
    {
      image: ContainerOne,
      title: "Verify Your Identity",
      content: `Complete the identity verification process to ensure
                compliance and unlock full access to our platform's
                features.`,
    },
    {
      image: ContainerTwo,
      title: "Secure Your Account",
      content: `Set up two-factor authentication (2FA) and create a strong, unique password
                to ensure the highest level of security for your account.`,
    },
    {
      image: ContainerThree,
      title: "Fund Your Wallet",
      content: `Deposit funds into your cryptocurrency wallet using your preferred payment method,
                enabling you to start trading and investing in digital assets right away.`,
    },
  ],
  teamList: [
    {
      name: "Li Qin Kuo",

      designation: "Blockchain Architect",
      image: TeamOne, // Add the appropriate image URL or import he
      socialLinkOne: [
        { icon: <FaFacebook />, link: "https://www.facebook.com" },
        { icon: <FaTwitter />, link: "https://www.twitter.com" },
      ],
      socialLinkTwo: [
        { icon: <FaLinkedinIn />, link: "https://www.linkedin.com" },
        { icon: <FaPinterestP />, link: "https://www.pinterest.com" },
      ],
    },
    {
      name: "Kent S. Galloway",
      designation: "Lead  Contract Developer",
      image: TeamTwo, // Add the appropriate image URL or import here
      socialLinkOne: [
        { icon: <FaFacebook />, link: "https://www.facebook.com" },
        { icon: <FaTwitter />, link: "https://www.twitter.com" },
      ],
      socialLinkTwo: [
        { icon: <FaLinkedinIn />, link: "https://www.linkedin.com" },
        { icon: <FaPinterestP />, link: "https://www.pinterest.com" },
      ],
    },
    {
      name: "Sophia Martinez",
      designation: "Chief Technology Officer",
      image: TeamThree, // Add the appropriate image URL or import here
      socialLinkOne: [
        { icon: <FaFacebook />, link: "https://www.facebook.com" },
        { icon: <FaTwitter />, link: "https://www.twitter.com" },
      ],
      socialLinkTwo: [
        { icon: <FaLinkedinIn />, link: "https://www.linkedin.com" },
        { icon: <FaPinterestP />, link: "https://www.pinterest.com" },
      ],
    },
    {
      name: "Yuvhen Oleksiy",
      designation: "Marketing Strategist",
      image: TeamFour, // Add the appropriate image URL or import here
      socialLinkOne: [
        { icon: <FaFacebook />, link: "https://www.facebook.com" },
        { icon: <FaTwitter />, link: "https://www.twitter.com" },
      ],
      socialLinkTwo: [
        { icon: <FaLinkedinIn />, link: "https://www.linkedin.com" },
        { icon: <FaPinterestP />, link: "https://www.pinterest.com" },
      ],
    },
    {
      name: "Gerardo Arambula",
      designation: "Marketer",
      image: TeamFive, // Add the appropriate image URL or import he
      socialLinkOne: [
        { icon: <FaFacebook />, link: "https://www.facebook.com" },
        { icon: <FaTwitter />, link: "https://www.twitter.com" },
      ],
      socialLinkTwo: [
        { icon: <FaLinkedinIn />, link: "https://www.linkedin.com" },
        { icon: <FaPinterestP />, link: "https://www.pinterest.com" },
      ],
    },
    {
      name: "Candida Young",
      designation: "Entrepreneur",
      image: TeamSix, // Add the appropriate image URL or import here
      socialLinkOne: [
        { icon: <FaFacebook />, link: "https://www.facebook.com" },
        { icon: <FaTwitter />, link: "https://www.twitter.com" },
      ],
      socialLinkTwo: [
        { icon: <FaLinkedinIn />, link: "https://www.linkedin.com" },
        { icon: <FaPinterestP />, link: "https://www.pinterest.com" },
      ],
    },
    {
      name: "Matthew Hudgins",
      designation: "Blockchain Entrepreneur",
      image: TeamSeven, // Add the appropriate image URL or import here
      socialLinkOne: [
        { icon: <FaFacebook />, link: "https://www.facebook.com" },
        { icon: <FaTwitter />, link: "https://www.twitter.com" },
      ],
      socialLinkTwo: [
        { icon: <FaLinkedinIn />, link: "https://www.linkedin.com" },
        { icon: <FaPinterestP />, link: "https://www.pinterest.com" },
      ],
    },
    {
      name: "Sherry Buttram",
      designation: "Fin-Tech Investor",
      image: TeamEight, // Add the appropriate image URL or import here
      socialLinkOne: [
        { icon: <FaFacebook />, link: "https://www.facebook.com" },
        { icon: <FaTwitter />, link: "https://www.twitter.com" },
      ],
      socialLinkTwo: [
        { icon: <FaLinkedinIn />, link: "https://www.linkedin.com" },
        { icon: <FaPinterestP />, link: "https://www.pinterest.com" },
      ],
    },
  ],
  faqsOne: [
    {
      titleText: "What is FOX token?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "FOX token is a decentralized cryptocurrency that can be used for transactions within our platform. It provides users with lower fees and faster transactions.",
    },
    {
      titleText: "How to create a wallet for FOX token?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "To create a wallet, log in to your account and navigate to the wallet section. Click on 'Create Wallet' and follow the instructions provided.",
    },
    {
      titleText: "How to sell FOX token?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "To sell FOX tokens, go to the trading section of your account. Select the FOX token, enter the amount you wish to sell, and confirm the transaction.",
    },
    {
      titleText: "Can I stake FOX tokens?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "Yes, you can stake FOX tokens to earn rewards. Go to the staking section of your account, choose the amount of FOX tokens you want to stake, and follow the staking instructions.",
    },
    {
      titleText: "What are the fees for trading FOX token?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "Trading fees for FOX tokens vary depending on the trading pair and the type of transaction. Please check the fee schedule in the trading section for detailed information.",
    },
  ],
  faqsTwo: [
    {
      titleText: "How to transfer FOX tokens to another wallet?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "To transfer FOX tokens, go to the wallet section of your account, select the FOX token, enter the recipient's wallet address, and confirm the transfer.",
    },
    {
      titleText: "What is the minimum amount to buy FOX token?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "The minimum amount to buy FOX token is 10 FOX. You can purchase FOX tokens through the trading section of your account.",
    },
    {
      titleText: "Is there a mobile app for managing FOX tokens?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "Yes, our mobile app is available for both iOS and Android devices. You can download it from the App Store or Google Play to manage your FOX tokens on the go.",
    },
    {
      titleText: "How to contact support for FOX token issues?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "If you encounter any issues with FOX tokens, you can contact our support team via the support section in your account or by emailing support@example.com.",
    },
    {
      titleText: "What are the benefits of holding FOX tokens?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "Holding FOX tokens provides various benefits, including lower transaction fees, access to exclusive services, and eligibility for special promotions.",
    },
  ],
  getInTouch: [
    {
      text: "123 Main Street, Suite 100 <br/> Anytown, CA 12345, USA",
      icon: <FaRegAddressCard size={40} color="var(--site-primary-color)" />,
    },
    {
      text: "Monday - Friday: 9:00 AM - 6:00 PM <br/> Saturday - Sunday: Closed",
      icon: <FaRegCalendarDays size={40} color="var(--site-primary-color)" />,
    },
    {
      text: "Phone: +1 234 567 890 <br/> Email: support@example.com, <br/> Response within 24 hours",
      icon: <FaPhoneAlt size={40} color="var(--site-primary-color)" />,
    },
  ],
  blogItems: [
    {
      location: "London, UK",
      title:
        "Blockchain Revolution: How Decentralization is Changing the World",
      date: "30/08/2024",
      time: "11:00 AM",
      link: "/",
      image: EventOne,
    },
    {
      location: "Singapore",
      title: "Crypto Regulations: Navigating the Legal Landscape in 2024",
      date: "05/09/2024",
      time: "2:00 PM",
      link: "/",
      image: EventTwo,
    },
    {
      location: "Tokyo, Japan",
      title: "The Future of NFTs: Beyond Art and Gaming",
      date: "12/09/2024",
      time: "10:00 AM",
      link: "/",
      image: EventThree,
    },
  ],
  footerList: [
    {
      title: "Company",
      content: [
        { link: "/", text: "About Us" },
        { link: "/", text: "Careers" },
        { link: "/", text: "Press" },
        { link: "/", text: "Blog" },
      ],
    },
    {
      title: "Resources",
      content: [
        { link: "/", text: "Help Center" },
        { link: "/", text: "Community" },
        { link: "/", text: "Guides" },
        { link: "/", text: "Terms & Conditions" },
      ],
    },
    {
      title: "Contact",
      content: [
        { link: "/", text: "Support" },
        { link: "/", text: "Partnerships" },
        { link: "/", text: "Feedback" },
        { link: "/", text: "Our Location" },
      ],
    },
  ],
}
export default data
