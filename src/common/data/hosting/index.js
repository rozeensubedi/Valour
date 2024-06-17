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
} from "react-icons/fa"
export const data = {
  team: [
    {
      image: "EmployeeOne",
      designation: "Senior Developer",
      name: "Emily Clark",
      socialMedia: [
        { icon: "<FaLinkedinIn/>", link: "https://www.linkedin.com" },
        { icon: "<FaTwitter/>", link: "https://www.twitter.com" },
        { icon: "<FaFacebook/>", link: "https://www.facebook.com" },
        { icon: "<FaWhatsapp/>", link: "https://www.whatsapp.com" },
      ],
    },
    {
      image: "EmployeeTwo",
      designation: "Project Manager",
      name: "John Doe",
      socialMedia: [
        { icon: "<FaLinkedinIn/>", link: "https://www.linkedin.com" },
        { icon: "<FaTwitter/>", link: "https://www.twitter.com" },
        { icon: "<FaFacebook/>", link: "https://www.facebook.com" },
        { icon: "<FaWhatsapp/>", link: "https://www.whatsapp.com" },
      ],
    },
    {
      image: "EmployeeThree",
      designation: "UX/UI Designer",
      name: "Sarah Lee",
      socialMedia: [
        { icon: "<FaLinkedinIn/>", link: "https://www.linkedin.com" },
        { icon: "<FaDribbble/>", link: "https://www.dribbble.com" },
        { icon: "<FaFacebook/>", link: "https://www.facebook.com" },
        { icon: "<FaWhatsapp/>", link: "https://www.whatsapp.com" },
      ],
    },
    {
      image: "EmployeeFour",
      designation: "System Administrator",
      name: "James Smith",
      socialMedia: [
        { icon: "<FaLinkedinIn/>", link: "https://www.linkedin.com" },
        { icon: "<FaGithub/>", link: "https://www.github.com" },
        { icon: "<FaFacebook/>", link: "https://www.facebook.com" },
        { icon: "<FaWhatsapp/>", link: "https://www.whatsapp.com" },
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
  ]
}
