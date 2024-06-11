import React from 'react';
//Icons
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"
import { GrGooglePlus } from "react-icons/gr"
//Image
import LogoImage from "../../assets/images/agency/icon/logo.png"
import digitalStrategyImg from "../../assets/images/agency/icon/icons.png"
import ClientOne from '../../assets/images/agency/clients/01.png';
import ClientTwo from "../../assets/images/agency/clients/02.png"
import ClientThree from "../../assets/images/agency/clients/03.png"
import ClientFour from "../../assets/images/agency/clients/04.png"

export const data = {
  icons: [
    {
      facebook: <FaFacebookF />,
      twitter: <FaTwitter />,
      linkedin: <FaLinkedinIn />,
      gplus: <GrGooglePlus/>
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
      img: { digitalStrategyImg },
      title: "Digital Strategy",
      content:
        "Bibendum libero enim donec elementum inc eptos feugiat praesent parturient pote susp endisse. Dapibus eros sapien blandit nibher scelerisque ullamcorper",
    },
    {
      img: { digitalStrategyImg },

      title: "Audience Analysis",
      content:
        "Aliquam euismod, nisi quis bibendum suscipit, risus nulla dapibus nisl, et dictum lorem arcu a turpis. Morbi consectetur urna libero, et fermentum massa gravida nec.",
    },
    {
      img: { digitalStrategyImg },

      title: "Content Strategy",
      content:
        "Vivamus luctus magna quis bibendum. Ut convallis, nulla a lobortis condimentum, risus ante suscipit massa. Quisque cursus, metus vitae pharetra auctor.",
    },
    {
      img: { digitalStrategyImg },

      title: "Social Media Engagement",
      content:
        "Facilisis volutpat est velit egestas dui id ornare arcu odio ut. Fusce id velit ut tortor pretium viverra suspendisse potenti. Arcu risus feugiat in ante metus dictum.",
    },
  ],
  ourClient: [
    {img: ClientOne, alt:'ClientImage'},
    {img: ClientTwo, alt:'ClientImage'},
    {img: ClientThree, alt:'ClientImage'},
    {img: ClientFour, alt:'ClientImage'},
    {img: ClientFour, alt:'ClientImage'},
    {img: ClientFour, alt:'ClientImage'},
    {img: ClientFour, alt:'ClientImage'},
    {img: ClientFour, alt:'ClientImage'},
  ],
}
