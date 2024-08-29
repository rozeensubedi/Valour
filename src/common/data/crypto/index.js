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
    "Strategic Blockchain Solutions",
    "ICO Management",
    "Financial Advisory",
    "Contract Development",
    "Crypto Guidance",
    "Compliance Services",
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
      title: "Real-Time Crypto Prices",
      content:
        "Track live cryptocurrency prices and explore various trading options including Spot Trade, Futures Trade, P2P, Staking, Mining, and Margin trading.",
    },
    {
      title: "Secure Wallet Integration",
      content:
        "Connect your cryptocurrency wallets effortlessly with advanced encryption for secure transactions and trading.",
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
    "Exclusive Investment Access",
    "Detailed Token Distribution",
    "Project Roadmap & Key Dates",
    "Whitelist Enrollment",
    "Early Bird Incentives",
    "Staking Benefits & Rewards",
  ],
  ourAppFeatures: [
    {
      "title": "Live Crypto Prices",
      "content": "Get instant updates on cryptocurrency prices to monitor the value of your assets in real time and make smart trading decisions."
    },
    {
      "title": "Secure Wallet Management",
      "content": "Link and manage your crypto wallets securely within the app, with top-notch encryption to keep your digital assets safe."
    },
    {
      "title": "Powerful Trading Tools",
      "content": "Access advanced tools like interactive charts, automated trading setups, and live market alerts to enhance your trading strategy."
    },
    {
      "title": "Detailed Transaction Records",
      "content": "View comprehensive records of all your transactions and trades. Easily track your financial activities and generate reports for better oversight."
    }
  ],
  
  appsLogo: [
    { image: GooglePlay, text: "Google Play" },
    { image: AndroidImage, text: "Android" },
    { image: AppStoreImage, text: "App Store" },
    { image: WindowsImage, text: "Windows" },
  ],
  getStartedSteps: [  {    image: ContainerOne,    title: "Verify Your Identity",    content: `Complete KYC to access all features and comply with regulations.`,  },  {    image: ContainerTwo,    title: "Secure Your Account",    content: `Enable 2FA and use a strong password to protect your account.`,  },  {    image: ContainerThree,    title: "Deposit Funds",    content: `Add funds to your wallet to start trading and investing.`,  },],
  
  teamList :[
    {
      name: "Li Qin Kuo",
      designation: "Blockchain Architect",
      image: TeamOne,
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
      designation: "Lead Contract Developer",
      image: TeamTwo,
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
      image: TeamThree,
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
      image: TeamFour,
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
      image: TeamFive,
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
      image: TeamSix,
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
      image: TeamSeven,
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
      image: TeamEight,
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
      titleText: "What is Valour Token?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "Valour Token is a digital currency used on our platform for various transactions. It offers benefits such as reduced fees and faster processing times.",
    },
    {
      titleText: "How do I create a Valour Token wallet?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "To create a wallet, log in to your account and navigate to the 'Wallet' section. Click on 'Create Wallet' and follow the on-screen instructions.",
    },
    {
      titleText: "How can I sell Valour Tokens?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "To sell Valour Tokens, go to the trading section of your account. Select Valour Token, enter the amount you wish to sell, and confirm the transaction.",
    },
    {
      titleText: "Can I stake Valour Tokens?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "Yes, you can stake Valour Tokens to earn rewards. Navigate to the staking section of your account, choose the amount you want to stake, and follow the instructions.",
    },
    {
      titleText: "What are the trading fees for Valour Token?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "Trading fees for Valour Tokens vary based on the trading pair and transaction type. Please check the fee schedule in the trading section for detailed information.",
    },
  ],
  faqsTwo: [
    {
      titleText: "How do I transfer Valour Tokens to another wallet?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "To transfer Valour Tokens, go to the wallet section of your account, select Valour Token, enter the recipient's wallet address, and confirm the transfer.",
    },
    {
      titleText: "What is the minimum amount to buy Valour Token?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "The minimum amount to buy Valour Token is 10 VAL. Purchase Valour Tokens through the trading section of your account.",
    },
    {
      titleText: "Is there a mobile app for managing Valour Tokens?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "Yes, our mobile app is available for iOS and Android. Download it from the App Store or Google Play to manage your Valour Tokens on the go.",
    },
    {
      titleText: "How do I contact support for Valour Token issues?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "For issues with Valour Tokens, contact our support team via the support section in your account or email support@example.com.",
    },
    {
      titleText: "What are the benefits of holding Valour Tokens?",
      openingIcon: <FiMinus size={20} />,
      closingIcon: <FaPlus size={20} />,
      content:
        "Holding Valour Tokens offers benefits like reduced transaction fees, access to exclusive features, and eligibility for special promotions.",
    },
  ],
  getInTouch: [
    {
      text: "123 Main Street, Suite 100<br/>Anytown, CA 12345, USA",
      icon: <FaRegAddressCard size={40} color="var(--site-primary-color)" />,
    },
    {
      text: "Monday - Friday: 9:00 AM - 6:00 PM<br/>Saturday - Sunday: Closed",
      icon: <FaRegCalendarDays size={40} color="var(--site-primary-color)" />,
    },
    {
      text: "Phone: +1 234 567 890<br/>Email: no-reply@wpmotif.com<br/>We respond within 24 hours",
      icon: <FaPhoneAlt size={40} color="var(--site-primary-color)" />,
    },
  ],
  blogItems: [
    {
      location: "London, UK",
      title: "Decentralization Unleashed: The Impact of Blockchain on Global Industries",
      date: "30/08/2024",
      time: "11:00 AM",
      link: "/",
      image: EventOne,
    },
    {
      location: "Singapore",
      title: "Understanding Crypto Regulations: What You Need to Know for 2024",
      date: "05/09/2024",
      time: "2:00 PM",
      link: "/",
      image: EventTwo,
    },
    {
      location: "Tokyo, Japan",
      title: "NFTs Beyond Art: Exploring Emerging Use Cases and Innovations",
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
