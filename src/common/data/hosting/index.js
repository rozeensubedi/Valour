import EmployeeOne from "../../assets/images/global/our-team/team-1.jpg"
import EmployeeTwo from "../../assets/images/global/our-team/team-2.jpg"
import EmployeeThree from "../../assets/images/global/our-team/team-3.jpg"
import EmployeeFour from "../../assets/images/global/our-team/team-4.jpg"
import React from "react"
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaPinterestP,
  FaWhatsapp,
  FaDribbble, FaGithub
} from "react-icons/fa"

import CloudHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/cloud-hosting.svg"
import DedicatedHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/dedicated-hosting.svg"
import ResellerHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/reseller-hosting.svg"
import SharedHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/shared-hosting.svg"
import VpnHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/vpn-hosting.svg"
import WordpressHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/wordpress-hosting.svg"
import aboutImgOne from "../../../common/assets/images/hosting/about/about-image-one.jpg"
import aboutImgTwo from "../../../common/assets/images/hosting/about/about-image-two.jpg"
import aboutImgThree from "../../../common/assets/images/hosting/about/guarantee-icon.png"
import aboutImgFour from "../../../common/assets/images/hosting/about/service-icon.png"
import aboutImgFive from "../../../common/assets/images/hosting/about/support-icon.png"
import BlogImg from '../../../common/assets/images/hosting/contact-us/contact-us.jpg';
import ctaImg from "../../../common/assets/images/hosting/cta/cta-image.png"
import ctaImgTwo from "../../../common/assets/images/hosting/cta/cta-image-two.png"
import JCB from "../../../common/assets/images/hosting/footer/payment/jcb.png"
import MasterCard from "../../../common/assets/images/hosting/footer/payment/master-card.png"
import Paypal from "../../../common/assets/images/hosting/footer/payment/paypal.png"
import Visa from "../../../common/assets/images/hosting/footer/payment/visa.png"
export const data = {
  team: [
    {
      image: EmployeeOne,
      designation: "Senior Developer",
      name: "Emily Clark",
      socialMedia: [
        { icon: <FaLinkedinIn/>, link: "https://www.linkedin.com" },
        { icon: <FaTwitter/>, link: "https://www.twitter.com" },
        { icon: <FaFacebookF/>, link: "https://www.facebook.com" },
        { icon: <FaWhatsapp/>, link: "https://www.whatsapp.com" },
      ],
    },
    {
      image: EmployeeTwo,
      designation: "Project Manager",
      name: "John Doe",
      socialMedia: [
        { icon: <FaLinkedinIn/>, link: "https://www.linkedin.com" },
        { icon: <FaTwitter/>, link: "https://www.twitter.com" },
        { icon: <FaFacebookF/>, link: "https://www.facebook.com" },
        { icon: <FaWhatsapp/>, link: "https://www.whatsapp.com" },
      ],
    },
    {
      image: EmployeeThree,
      designation: "UX/UI Designer",
      name: "Sarah Lee",
      socialMedia: [
        { icon: <FaLinkedinIn/>, link: "https://www.linkedin.com" },
        { icon: <FaDribbble/>, link: "https://www.dribbble.com" },
        { icon: <FaFacebookF/>, link: "https://www.facebook.com" },
        { icon: <FaWhatsapp/>, link: "https://www.whatsapp.com" },
      ],
    },
    {
      image: EmployeeFour,
      designation: "System Administrator",
      name: "James Smith",
      socialMedia: [
        { icon: <FaLinkedinIn/>, link: "https://www.linkedin.com" },
        { icon: <FaGithub/>, link: "https://www.github.com" },
        { icon: <FaFacebookF/>, link: "https://www.facebook.com" },
        { icon: <FaWhatsapp/>, link: "https://www.whatsapp.com" },
      ],
    },
  ],
  domainList:[
    {
            name: '.ninja',
            link: '#'
    },
    {
            name: '.reviews',
            link: '#'
    },
    {
            name: '.wiki',
            link: '#'
    },
    {
            name: '.rentals',
            link: '#'
    },
    {
            name: '.nyx',
            link: '#'
    },
    {
            name: '.vegas',
            link: '#'
    },
    {
            name: '.website',
            link: '#'
    },
    {
            name: '.app',
            link: '#'
    },
  ],
  ourServices: [
    {
        title: 'Wordpress Hosting',
        image: '',
        content: 'WordPress Hosting prov environment tailored to the needs of WordPress websitesoptimized servers'
    },
    {
        title: 'Shared Hosting',
        image: '',
        content: 'WordPress Hosting prov environment tailored to the needs of WordPress websitesoptimized servers'
    },
    {
        title: 'Cloud Servers',
        image: '',
        content: 'WordPress Hosting prov environment tailored to the needs of WordPress websitesoptimized servers'
    },
    {
        title: 'Free 24/7 Support',
        image: '',
        content: 'WordPress Hosting prov environment tailored to the needs of WordPress websitesoptimized servers'
    },
    {
        title: 'Virtual Private Service',
        image: '',
        content: 'WordPress Hosting prov environment tailored to the needs of WordPress websitesoptimized servers'
    },
  ],
  connectWithUs: [
    {logo: '', 
        itemList: ['+14587565', '+135987565'],
        
    },
    {logo: '', 
        itemList: ["1234 Elm St, Springfield"],
        
    },
    {
        logo: '',
        itemList: ['a@gmail.com', 'a@gmail.com']
    }

  ],
  navItems: [
    {link: '#', text: 'Home'},
    {link: '#', text: 'Pages'},
    {link: '#', text: 'Hosting', subMenu: [
      {image: SharedHosting,
        title:'Shared Hosting',
        description: 'Manage Shared Hosting'
      },
      {image: DedicatedHosting,
        title:'Dedicated Hosting',
        description: 'Hosting that gives you tools'
      },
      {image: ResellerHosting,
        title:'Reseller Hosting',
        description: 'Earn additional revenue'
      },
      {image: VpnHosting,
        title:'Vps Hosting',
        description: ''
      },
      {image: WordpressHosting,
        title:'Wordpress Hosting',
        description: 'WordPress Hosting speed'
      },
      {image: CloudHosting,
        title:'Cloud Hosting',
        description: 'Manage Cloud Hosting'
      },
    ]},
    {link: '#', text: 'Domain'},
    {link: '#', text: 'Help Center'},

  ],

  aboutFeatureItems: [
   { image:aboutImgThree,
    imageAlt: 'About Section Image',  
    infoTitle:'Guaranteed Results',
    infoContent: "Si massa morbi primis volutpat elementum potenti sapienegestas porttitor hendrerit nec torquent"
  },
   { image:aboutImgFour,
    imageAlt: 'About Section Image',  
    infoTitle:'Quality Services',
    infoContent: "Si massa morbi primis volutpat elementum potenti sapienegestas porttitor hendrerit nec torquent"
  },
   { image:aboutImgFive,
    imageAlt: 'About Section Image',  
    infoTitle:'Full Support',
    infoContent: "Si massa morbi primis volutpat elementum potenti sapienegestas porttitor hendrerit nec torquent"
  },
  ],
  bannerFeatureItems: [
    {bannerSpan: '1M+', bannerTitle:"Active Website"},
    {bannerSpan: '500K', bannerTitle:"Worldwide Website"},
    {bannerSpan: '48+', bannerTitle:"Web Apps"},
  ],
  blogItems: [
    {
      image: BlogImg,
      link: '#',
      title: 'First Post Title',
      publishedAt: 'June 16, 2024',
      cat: 'Wordpress',
      commentsCount: 0,
      buttonText: 'View Full Post',
    },
    {
      image: BlogImg,
      link: '#',
      title: 'First Post Title',
      publishedAt: 'June 16, 2024',
      cat: 'Wordpress',
      commentsCount: 0,
      buttonText: 'View Full Post',
    },
    {
      image: BlogImg,
      link: '#',
      title: 'First Post Title',
      publishedAt: 'June 16, 2024',
      cat: 'Wordpress',
      commentsCount: 0,
      buttonText: 'View Full Post',
    },
  ],
  ctaItems: [
    {
      image: ctaImg,
      imageAlt: 'CTA image',
      title: 'Days money back guarantee',
      content: "Share processes an data secure lona need to know basis without the need." ,  
      buttonText: 'Know More'
      
    },
    {
      image: ctaImgTwo,
      imageAlt: 'CTA image',
      title: 'Build and protect your brand',
      content: "Share processes an data secure lona need to know basis without the need." ,  
      buttonText: 'Know More'

    },
  ],
  footerAcceptedPayments: [
    JCB, MasterCard, Paypal, Visa
  ],

}
