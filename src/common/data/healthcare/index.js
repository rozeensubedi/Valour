import BannerImageOne from "../../assets/images/healthcare/banner/banner-img-one.webp"
import BannerImageTwo from "../../assets/images/healthcare/banner/banner-img-two.webp"
import BannerImageThree from "../../assets/images/healthcare/banner/banner-img-three.webp"
import { FaLocationDot } from "react-icons/fa6"
import { FaUserDoctor } from "react-icons/fa6"
import { FaRegCalendarAlt } from "react-icons/fa"
import ServiceImageOne from "../../assets/images/healthcare/services/service-img-one.webp"
import ServiceImageTwo from "../../assets/images/healthcare/services/service-img-two.webp"
import ServiceImageThree from "../../assets/images/healthcare/services/service-img-three.webp"
import ServiceShape from "../../assets/images/healthcare/services/service-shape.webp"
import React from "react"
import { BiSolidCheckCircle } from "react-icons/bi"
import { IoIosArrowDown } from "react-icons/io"
import BlogImgOne from "../../assets/images/healthcare/blog/blog-img-one.webp"
import BlogImgTwo from "../../assets/images/healthcare/blog/blog-img-two.webp"
import BlogImgThree from "../../assets/images/healthcare/blog/blog-img-three.webp"
import Quote from "../../assets/images/healthcare/testimonial/quote.svg"
import TestimonialImgOne from "../../../common/assets/images/healthcare/testimonial/testimonial-img-one.webp"
import TestimonialImgTwo from "../../../common/assets/images/healthcare/testimonial/testimonial-img-two.webp"
import TestimonialImgThree from "../../../common/assets/images/healthcare/testimonial/testimonial-img-three.webp"
import TestimonialImgFour from "../../../common/assets/images/healthcare/testimonial/testimonial-img-four.webp"
import TeamImgOne from "../../assets/images/healthcare/team/team-img-one.webp"
import TeamImgTwo from "../../assets/images/healthcare/team/team-img-two.webp"
import TeamImgThree from "../../assets/images/healthcare/team/team-img-three.webp"
import TeamImgFour from "../../assets/images/healthcare/team/team-img-four.webp"
import PartnerImgOne from "../../assets/images/healthcare/partner/partner-img-one.webp"
import PartnerImgTwo from "../../assets/images/healthcare/partner/partner-img-two.webp"
import PartnerImgThree from "../../assets/images/healthcare/partner/partner-img-three.webp"
import PartnerImgFour from "../../assets/images/healthcare/partner/partner-img-four.webp"
import PartnerImgFive from "../../assets/images/healthcare/partner/partner-img-five.webp"
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6"
import { Link } from "gatsby"
export const data = {
  socialLinks: [
    { link: "https://www.facebook.com", icon: <FaFacebookF /> },
    { link: "https://www.twitter.com", icon: <FaXTwitter /> },
    { link: "https://www.instagram.com", icon: <FaInstagram /> },
    { link: "https://www.linkedin.com", icon: <FaLinkedinIn /> },
  ],
  navbar: [
    { title: "Home", link: "/" },
    { title: "About", link: "/about" },
    { title: "Service", link: "/service" },
    { title: "Blog", link: "/blog-item" },
    { title: "Contact", link: "/contact" },
  ],
  bannerContent: [
    {
      title: "Protect Your Health And Take Care Your Health",
      content:
        " Contrary to popular belief, Lorem Ipsum is not simply random text It has roots in a piece of classical.",
      buttonText: "Get Appointment",
      link: "#",
      image: BannerImageOne,
    },
    {
      title: "Essential Steps for Safeguarding Your Health",
      content:
        "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in piece of classical.",
      buttonText: "Get Appointment",
      link: "#",
      image: BannerImageTwo,
    },
    {
      title: "Healthcare Habits: How to Care for Your Well-being",
      content:
        "Contrary to popular belief, Lorem Ipsum is not simply random text It has roots in a piece of classical.",
      buttonText: "Get Appointment",
      link: "#",
      image: BannerImageThree,
    },
  ],
  category: [
    {
      animationAttribute: "fade-down-right",
      title: "Schedule Hours",
      content: (
        <ul>
          <li>
            <span>Monday – Friday</span>
            <span>08:00 - 18:00</span>
          </li>
          <li>
            <span>Saturday</span>
            <span>09:30 - 17:30</span>
          </li>
          <li>
            <span>Sunday</span>
            <span>09:00 - 15:30</span>
          </li>
          <li>
            <span>24/7 Service Available</span>
          </li>
        </ul>
      ),
      icon: <FaRegCalendarAlt />,
    },
    {
      animationAttribute: "fade-up",
      title: "Our Location",
      content: (
        <>
          <p>
            Search our locations to find the one nearest you Get the answers and
            assurance you deserve with accuracy you can trust.
          </p>
          <Link className="button" to="/">Get DIRECTIONS</Link>
        </>
      ),
      icon: <FaLocationDot />,
    },
    {
      animationAttribute: "fade-down-left",
      title: "Emergency Service",
      content: (
        <>
          <div className="categories-detail-info">
            <p>
              Our Location Emergency Medical Services, more commonly known as
              EMS, is a system that responds
            </p>
          </div>
          <div className="categories-info-contact">
            <div className="contact-info">
              <FaUserDoctor />
            </div>
            <div className="contact-number">
              <span className="title">Emergency Cases</span>
              <span className="number">1-800-123-4560</span>
            </div>
          </div>
        </>
      ),
      icon: <FaUserDoctor />,
    },
  ],

  aboutSectionFeatures: [
    { icon: <BiSolidCheckCircle />, item: "Monthly Checkups" },
    { icon: <BiSolidCheckCircle />, item: "Cosmetic Filling" },
    { icon: <BiSolidCheckCircle />, item: "Caring Medical Team" },
    { icon: <BiSolidCheckCircle />, item: "Dental X-Ray" },
    { icon: <BiSolidCheckCircle />, item: "Proactive and Fast Results" },
    { icon: <BiSolidCheckCircle />, item: "Complete Crown" },
  ],
  services: [
    {
      image: ServiceImageOne,
      shapeImage: ServiceShape,
      animationAttribute: "zoom-in-up",
      name: "Dr. Lenin Michel",
      title: "Health & Research",
      content:
        "Exploring intersections of health and research to advance medicine, improve treatments, and enhance well-being globally through innovative studies.",
      buttonText: "Read More",
      link: "#",
    },
    {
      image: ServiceImageTwo,
      shapeImage: ServiceShape,
      animationAttribute: "zoom-in",
      name: "Dr. Sophia Carter",
      title: "Public Health Initiatives",
      content:
        "Driving community health improvements through evidence-based programs, policy advocacy, and collaborative efforts to tackle global health challenges.",
      buttonText: "Learn More",
      link: "#",
    },
    {
      image: ServiceImageThree,
      shapeImage: ServiceShape,
      animationAttribute: "zoom-in-up",
      name: "Dr. Mark Thompson",
      title: "Clinical Innovations",
      content:
        "Pioneering new clinical practices and technologies to enhance patient care, optimize treatment outcomes, and elevate healthcare standards worldwide.",
      buttonText: "Discover More",
      link: "#",
    },
  ],
  faqs: [
    {
      title: "What services does the clinic offer?",
      openingIcon: <IoIosArrowDown size={14} />,
      closingIcon: <IoIosArrowDown size={14} />,
      content:
        "Our clinic is strategically located for easy access, ensuring that you can reach us conveniently from various parts of the community. We also provide accessibility.",
    },
    {
      title: "How can I book an appointment?",
      openingIcon: <IoIosArrowDown size={14} />,
      closingIcon: <IoIosArrowDown size={14} />,
      content:
        "Booking an appointment with us is simple and convenient. You can book online through our website or call our clinic during business hours.",
    },
    {
      title: "What are the clinic's operating hours?",
      openingIcon: <IoIosArrowDown size={14} />,
      closingIcon: <IoIosArrowDown size={14} />,
      content:
        "Our clinic operates Monday to Friday from 8 AM to 6 PM and Saturday from 9 AM to 1 PM. We are closed on Sundays and public holidays.",
    },
  ],
  testimonials: [
    {
      stars: "3.5",
      content: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tenetur
        mollitia incidunt accusamus et dignissimos libero, officiis cumque eaque
        aliquid distinctio obcaecati ratione ut dicta quibusdam porro autem
        maxime saepe id. Saepe modi maiores eum rem, accusantium, excepturi quia
        culpa quae a laboriosam adipisci natus vel enim. Molestiae, quia sit
        itaque sed vitae alias amet id numquam, iure ipsa explicabo adipisci?`,
      image: TestimonialImgOne,
      name: "Pelican Steve",
      imageQuote: Quote,
      designation: "Neurologist",
      animationAttribute: "fade-down",
    },
    {
      stars: "4.5",
      content: `Ut enim ad minima veniam, quis Mauris sagittis rhoncus sociosqu lectus euismod lobortis aliquam molestie non pharetra sagittis eros. Amet tellus ornare aptent senectus aptent eget consequat felis nullam mattis tellus. Fames urna imperdiet mus sociosqu.`,
      image: TestimonialImgTwo,
      name: "John Doe",
      imageQuote: Quote,
      designation: "Dermatologist",
      animationAttribute: "fade-up",
    },
    {
      stars: "4.2",
      content: `Quam Ornare commodo erat integer odio condimentum enim ultrices maecenas in sollicitudin ipsum orci montes massa nostra phasellus ipsum adipiscing. A dis litora vitae, erat, cubilia. Vel nullam neque. Phasellus.`,
      image: TestimonialImgThree,
      name: "Emily Brown",
      imageQuote: Quote,
      designation: "Psychiatrist",
      animationAttribute: "fade-down",
    },

    {
      stars: "4.7",
      content: `Leo posuere interdum cubilia molestie etiam dui habitasse cras fermentum semper risus ornare, consequat sagittis, ac orci, fringilla amet accumsan class eros sapien, nostra parturient. Massa maecenas nascetur dictumst blandit.`,
      image: TestimonialImgFour,
      name: "Laura Wilson",
      imageQuote: Quote,
      designation: "Endocrinologist",
      animationAttribute: "fade-up",
    },
  ],
  counterContent: [
    { number: 69, suffix: "k+", text: "Satisfied Patients" },
    { number: 150, suffix: "+", text: "Experienced Doctors" },
    { number: 8, suffix: "+", text: "Year Experiences" },
    { number: 120, suffix: "k+", text: "Successful Surgeries" },
  ],
  ourDoctors: [
    {
      name: "Dr. Natalie William",
      designation: "Assistant Surgeon",
      image: TeamImgOne,
      animationAttribute: "zoom-in-up",
      socialLinks: [
        { link: "https://www.facebook.com", icon: <FaFacebookF /> },
        { link: "https://www.twitter.com", icon: <FaXTwitter /> },
        { link: "https://www.instagram.com", icon: <FaInstagram /> },
        { link: "https://www.linkedin.com", icon: <FaLinkedinIn /> },
      ],
    },
    {
      name: "Dr. James Smith",
      designation: "Chief Cardiologist",
      image: TeamImgTwo,
      animationAttribute: "zoom-in-down",
      socialLinks: [
        { link: "https://www.facebook.com", icon: <FaFacebookF /> },
        { link: "https://www.twitter.com", icon: <FaXTwitter /> },
        { link: "https://www.instagram.com", icon: <FaInstagram /> },
        { link: "https://www.linkedin.com", icon: <FaLinkedinIn /> },
      ],
    },
    {
      name: "Dr. Linda Johnson",
      designation: "Senior Dermatologist",
      image: TeamImgThree,
      animationAttribute: "zoom-in-up",
      socialLinks: [
        { link: "https://www.facebook.com", icon: <FaFacebookF /> },
        { link: "https://www.twitter.com", icon: <FaXTwitter /> },
        { link: "https://www.instagram.com", icon: <FaInstagram /> },
        { link: "https://www.linkedin.com", icon: <FaLinkedinIn /> },
      ],
    },
    {
      name: "Dr. Michael Brown",
      designation: "Orthopedic Surgeon",
      image: TeamImgFour,
      animationAttribute: "zoom-in-down",
      socialLinks: [
        { link: "https://www.facebook.com", icon: <FaFacebookF /> },
        { link: "https://www.twitter.com", icon: <FaXTwitter /> },
        { link: "https://www.instagram.com", icon: <FaInstagram /> },
        { link: "https://www.linkedin.com", icon: <FaLinkedinIn /> },
      ],
    },
  ],
  blogs: [
    {
      title: "Transplantation Techniques & Heart Surgery",
      link: "/blog-item",
      date: "June 11, 2024",
      author: "Admin",
      tags: "medical",
      image: BlogImgOne,
      animationAttribute: "fade-right",
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor inci ut labore et dolore magna
                        aliqua. Quis ipsum susp endisse ultrices gravida tempor.`,
    },
    {
      title: "Advancements in Neurological Treatments",
      link: "/blog-item",
      date: "July 5, 2024",
      author: "Admin",
      tags: "neurology",
      image: BlogImgTwo,
      animationAttribute: "zoom-out",
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      sed do eiusmod tempor inci ut labore et dolore magna
      aliqua. Quis ipsum susp endisse ultrices gravida tempor.`,
    },
    {
      title: "Innovative Approaches to Pediatric Care",
      link: "/blog-item",
      date: "August 20, 2024",
      author: "Admin",
      tags: "pediatrics",
      image: BlogImgThree,
      animationAttribute: "fade-left",
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      sed do eiusmod tempor inci ut labore et dolore magna
      aliqua. Quis ipsum susp endisse ultrices gravida tempor.`,
    },
    ,
  ],
  ourPartners: [
    PartnerImgOne,
    PartnerImgTwo,
    PartnerImgThree,
    PartnerImgFour,
    PartnerImgFive,
    PartnerImgFour,
    PartnerImgOne,
    PartnerImgTwo,
  ],
  blogItemInfo: {
    title: "The Importance of Regular Health Caheck-Ups",
    content: (
      <>
        <p>
          Regular health check-ups are a crucial part of maintaining overall
          well-being and early detection of potential health issues.
        </p>
        <p>
          Regular health check-ups are a crucial part of maintaining overall
          well-being and early detection of potential health issues.
          Understanding the significance of these check-ups can help individuals
          take proactive steps towards better health, whether it’s for
          preventive care, managing chronic conditions, or identifying new
          health concerns. Essentially, regular health check-ups involve a
          comprehensive evaluation of your health status by a healthcare
          professional, including various tests and screenings tailored to your
          age, gender, and medical history.
        </p>
        <p>
          Preventive Care: One of the primary benefits of regular health
          check-ups is preventive care. By undergoing routine screenings and
          tests, healthcare providers can detect early signs of diseases such as
          hypertension, diabetes, and certain cancers, often before symptoms
          appear.
        </p>
        <p>
          Managing Chronic Conditions: For individuals with chronic conditions
          such as heart disease, asthma, or arthritis, regular health check-ups
          are essential for monitoring the condition, adjusting treatments, and
          preventing complications.
        </p>
        <p>
          Personalized Health Advice: During a health check-up, doctors provide
          personalized health advice based on the patient’s lifestyle, family
          history, and current health status. This may include recommendations
          on diet, exercise, stress management, and vaccinations.
        </p>
        <p>
          Building a Health History: Regular visits to a healthcare provider
          help build a comprehensive health history, making it easier to
          identify patterns and make informed decisions about your health. This
          can be particularly valuable in diagnosing and treating conditions
          that may develop over time.
        </p>
        <p>
          Early Detection Saves Lives: Early detection of serious health
          conditions can significantly improve treatment outcomes and survival
          rates. Regular screenings, such as mammograms, colonoscopies, and
          blood tests, can catch diseases in their earliest stages when they are
          most treatable.
        </p>
        <p>
          Peace of Mind: Knowing that you are taking proactive steps to monitor
          and maintain your health can provide peace of mind. Regular health
          check-ups can alleviate anxiety about potential health issues and help
          you feel more in control of your well-being.
        </p>
      </>
    ),
  },
}
