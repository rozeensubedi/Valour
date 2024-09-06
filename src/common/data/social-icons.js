import React from "react"
import { BsFillTelephoneFill } from "react-icons/bs"
import { BiSolidCheckCircle } from "react-icons/bi"

//Icons
import {
  FaFacebook,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaPinterestP,
  FaWhatsapp,
  FaDribbble,
  FaRegCalendarAlt,
  FaHandsHelping,
  FaBitcoin,
  FaEthereum,
  FaAirbnb,
  FaPhoneAlt,
} from "react-icons/fa"
import {
  FaCcMastercard,
  FaCcPaypal,
  FaCcStripe,
  FaCcVisa,
  FaHillAvalanche,
  FaLocationDot,
  FaMinus,
  FaPlus,
  FaRegAddressCard,
  FaRegCalendarDays,
  FaUserDoctor,
} from "react-icons/fa6"
import { HiOutlineMail } from "react-icons/hi"
import { IoIosArrowDown } from "react-icons/io"
import { GiHealthNormal, GiOpenBook, GiPeaceDove } from "react-icons/gi"
import { SiTether, SiSolana , SiRipple } from "react-icons/si";
import { RiXrpLine } from "react-icons/ri";


export const socialIcons = {
  facebook: props => <FaFacebook {...props} />,
  twitter: props => <FaTwitter {...props} />,
  linkedin: props => <FaLinkedinIn {...props} />,
  instagram: props => <FaInstagram {...props} />,
  pinterest: props => <FaPinterestP {...props} />,
  whatsapp: props => <FaWhatsapp {...props} />,
  dribbble: props => <FaDribbble {...props} />,
  BsFillTelephoneFill: props => <BsFillTelephoneFill {...props} />,
  HiOutlineMail: props => <HiOutlineMail {...props} />,
  FaRegCalendarAlt: props => <FaRegCalendarAlt {...props} />,
  FaLocationDot: props => <FaLocationDot {...props} />,
  FaUserDoctor: props => <FaUserDoctor {...props} />,
  BiSolidCheckCircle: props => <BiSolidCheckCircle {...props} />,
  IoIosArrowDown: props => <IoIosArrowDown {...props} />,
  FaCcVisa: props => <FaCcVisa {...props} />,
  FaCcPaypal: props => <FaCcPaypal {...props} />,
  FaCcMastercard: props => <FaCcMastercard {...props} />,
  FaCcStripe: props => <FaCcStripe {...props} />,
  PeaceDove: props => <GiPeaceDove {...props} />,
  OpenBook: props => <GiOpenBook {...props} />,
  HealthNormal: props => <GiHealthNormal {...props} />,
  HandsHelping: props => <FaHandsHelping {...props} />,
  FaBitcoin: props => <FaBitcoin {...props} />,
  FaEthereum: props => <FaEthereum {...props}/>,
  FaAirbnb: props => <FaAirbnb {...props}/>,
  SiTether: props => <SiTether {...props}/>,
  SiSolana: props => <SiSolana {...props}/>,
  RiXrpLine: props => <RiXrpLine {...props}/>,
  SiRipple: props => <SiRipple {...props}/>,
  FaHillAvalanche: props => <FaHillAvalanche {...props}/>,
  FaPlus: props => <FaPlus {...props}/>,
  FaMinus: props => <FaMinus {...props}/>,
  FaRegAddressCard: props => <FaRegAddressCard {...props}/>,
  FaRegCalendarDays: props => <FaRegCalendarDays {...props}/>,
  FaPhoneAlt: props => <FaPhoneAlt {...props}/>
}
