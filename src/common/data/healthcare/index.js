import BannerImageOne from "../../assets/images/healthcare/banner/banner-img-one.jpg"
import BannerImageTwo from "../../assets/images/healthcare/banner/banner-img-two.jpg"
import BannerImageThree from "../../assets/images/healthcare/banner/banner-img-three.jpg"
import { FaLocationDot } from "react-icons/fa6"
import { FaUserDoctor } from "react-icons/fa6"
import { FaRegCalendarAlt } from "react-icons/fa"
import ServiceImageOne from "../../assets/images/healthcare/services/service-img-one.jpg"
import ServiceShape from "../../assets/images/healthcare/services/service-shape.png"
import React from "react"
import { BiSolidCheckCircle } from "react-icons/bi"
import { IoIosArrowDown } from "react-icons/io"
import BlogImgOne from "../../assets/images/healthcare/blog/blog-img-one.jpg"
import BlogImgTwo from "../../assets/images/healthcare/blog/blog-img-two.jpg"
import BlogImgThree from "../../assets/images/healthcare/blog/blog-img-three.jpg"
import Quote from "../../assets/images/healthcare/testimonial/quote.svg"
import TeamImgOne from "../../assets/images/healthcare/team/team-img-one.jpg"
import TeamImgTwo from "../../assets/images/healthcare/team/team-img-two.jpg"
import TeamImgThree from "../../assets/images/healthcare/team/team-img-three.jpg"
import TeamImgFour from "../../assets/images/healthcare/team/team-img-four.jpg"
import PartnerImgOne from "../../assets/images/healthcare/partner/partner-img-one.png"
import PartnerImgTwo from "../../assets/images/healthcare/partner/partner-img-two.png"
import PartnerImgThree from "../../assets/images/healthcare/partner/partner-img-three.png"
import PartnerImgFour from "../../assets/images/healthcare/partner/partner-img-four.png"
import PartnerImgFive from "../../assets/images/healthcare/partner/partner-img-five.png"
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6"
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
      title: "Our Location",
      content: (
        <>
          <p>
            Search our locations to find the one nearest you Get the answers and
            assurance you deserve with accuracy you can trust.
          </p>
          <button>Get DIRECTIONS</button>
        </>
      ),
      icon: <FaLocationDot />,
    },

    {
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
      name: "Dr. Lenin Michel",
      title: "Health & Research",
      content:
        "Exploring intersections of health and research to advance medicine, improve treatments, and enhance well-being globally through innovative studies.",
      buttonText: "Read More",
      link: "#",
    },
    {
      image: ServiceImageOne,
      shapeImage: ServiceShape,

      name: "Dr. Sophia Carter",
      title: "Public Health Initiatives",
      content:
        "Driving community health improvements through evidence-based programs, policy advocacy, and collaborative efforts to tackle global health challenges.",
      buttonText: "Learn More",
      link: "#",
    },
    {
      image: ServiceImageOne,
      shapeImage: ServiceShape,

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
      image: "",
      name: "Pelican Steve",
      imageQuote: Quote,
      designation: "Neurologist",
    },
    {
      stars: "4.0",
      content: `Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.`,
      image: "",
      name: "Anna Belle",
      imageQuote: Quote,
      designation: "Cardiologist",
    },
    {
      stars: "4.5",
      content: `Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur?`,
      image: "",
      name: "John Doe",
      imageQuote: Quote,
      designation: "Dermatologist",
    },
    {
      stars: "5.0",
      content: `Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?`,
      image: "",
      name: "Jane Smith",
      imageQuote: Quote,
      designation: "Pediatrician",
    },
    {
      stars: "3.0",
      content: `Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.`,
      image: "",
      name: "Michael Johnson",
      imageQuote: Quote,
      designation: "Orthopedic Surgeon",
    },
    {
      stars: "4.2",
      content: `Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
      image: "",
      name: "Emily Brown",
      imageQuote: Quote,
      designation: "Psychiatrist",
    },
    {
      stars: "3.8",
      content: `Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.`,
      image: "",
      name: "William Davis",
      imageQuote: Quote,
      designation: "Gastroenterologist",
    },
    {
      stars: "4.7",
      content: `But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system.`,
      image: "",
      name: "Laura Wilson",
      imageQuote: Quote,
      designation: "Endocrinologist",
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
      link: "#",
      date: "June 11, 2024",
      author: "Admin",
      tags: "medical",
      image: BlogImgOne,
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor inci ut labore et dolore magna
                        aliqua. Quis ipsum susp endisse ultrices gravida tempor.`,
    },
    {
      title: "Advancements in Neurological Treatments",
      link: "#",
      date: "July 5, 2024",
      author: "Admin",
      tags: "neurology",
      image: BlogImgTwo,
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      sed do eiusmod tempor inci ut labore et dolore magna
      aliqua. Quis ipsum susp endisse ultrices gravida tempor.`,
    },
    {
      title: "Innovative Approaches to Pediatric Care",
      link: "#",
      date: "August 20, 2024",
      author: "Admin",
      tags: "pediatrics",
      image: BlogImgThree,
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
    title: 'The Importance of Regular Health Caheck-Ups',
    content: ( <>
     <p>
      Regular health check-ups are a crucial part of maintaining
      overall well-being and early detection of potential health
      issues.
    </p>
    <p>
      Regular health check-ups are a crucial part of maintaining
      overall well-being and early detection of potential health
      issues. Understanding the significance of these check-ups
      can help individuals take proactive steps towards better
      health, whether it’s for preventive care, managing chronic
      conditions, or identifying new health concerns. Essentially,
      regular health check-ups involve a comprehensive evaluation
      of your health status by a healthcare professional,
      including various tests and screenings tailored to your age,
      gender, and medical history.
    </p>
    <p>
      Preventive Care: One of the primary benefits of regular
      health check-ups is preventive care. By undergoing routine
      screenings and tests, healthcare providers can detect early
      signs of diseases such as hypertension, diabetes, and
      certain cancers, often before symptoms appear.
    </p>
    <p>
      Managing Chronic Conditions: For individuals with chronic
      conditions such as heart disease, asthma, or arthritis,
      regular health check-ups are essential for monitoring the
      condition, adjusting treatments, and preventing
      complications.
    </p>
    <p>
      Personalized Health Advice: During a health check-up,
      doctors provide personalized health advice based on the
      patient’s lifestyle, family history, and current health
      status. This may include recommendations on diet, exercise,
      stress management, and vaccinations.
    </p>
    <p>
      Building a Health History: Regular visits to a healthcare
      provider help build a comprehensive health history, making
      it easier to identify patterns and make informed decisions
      about your health. This can be particularly valuable in
      diagnosing and treating conditions that may develop over
      time.
    </p>
    <p>
      Early Detection Saves Lives: Early detection of serious
      health conditions can significantly improve treatment
      outcomes and survival rates. Regular screenings, such as
      mammograms, colonoscopies, and blood tests, can catch
      diseases in their earliest stages when they are most
      treatable.
    </p>
    <p>
      Peace of Mind: Knowing that you are taking proactive steps
      to monitor and maintain your health can provide peace of
      mind. Regular health check-ups can alleviate anxiety about
      potential health issues and help you feel more in control of
      your well-being.
    </p>
    </>),
  
  }

}
