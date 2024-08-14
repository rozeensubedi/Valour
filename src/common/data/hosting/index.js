import EmployeeOne from "../../../common/assets/images/hosting/team/team-1.webp"
import EmployeeTwo from "../../../common/assets/images/hosting/team/team-2.webp"
import EmployeeThree from "../../../common/assets/images/hosting/team/team-3.webp"
import EmployeeFour from "../../../common/assets/images/hosting/team/team-4.webp"

import React from "react"
import {
    FaFacebookF,
    FaTwitter,
    FaLinkedinIn,
    FaWhatsapp,
    FaDribbble,
    FaGithub,
} from "react-icons/fa"
import {FaCheck} from "react-icons/fa6"

import CloudHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/cloud-hosting.svg"
import DedicatedHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/dedicated-hosting.svg"
import ResellerHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/reseller-hosting.svg"
import SharedHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/shared-hosting.svg"
import VpnHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/vpn-hosting.svg"
import WordpressHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/wordpress-hosting.svg"
import aboutImgThree from "../../../common/assets/images/hosting/about/guarantee-icon.webp"
import aboutImgFour from "../../../common/assets/images/hosting/about/service-icon.webp"
import aboutImgFive from "../../../common/assets/images/hosting/about/support-icon.webp"
import BlogImg from "../../../common/assets/images/hosting/blog/blog-img-three.webp"
import BlogImgTwo from "../../../common/assets/images/hosting/blog/blog-img-four.webp"
import BlogImgThree from "../../../common/assets/images/hosting/blog/blog-img-five.webp"
import ctaImg from "../../../common/assets/images/hosting/cta/cta-image.webp"
import ctaImgTwo from "../../../common/assets/images/hosting/cta/cta-image-two.webp"
import JCB from "../../../common/assets/images/hosting/footer/payment/jcb.webp"
import MasterCard from "../../../common/assets/images/hosting/footer/payment/master-card.webp"
import Paypal from "../../../common/assets/images/hosting/footer/payment/paypal.webp"
import Visa from "../../../common/assets/images/hosting/footer/payment/visa.webp"

import ClientImageOne from "../../../common/assets/images/hosting/testimonials/client-one.webp"
import ClientImageTwo from "../../../common/assets/images/hosting/testimonials/client-two.webp"
import ClientImageThree from "../../../common/assets/images/hosting/testimonials/client-three.webp"

import serviceImgOne from "../../../common/assets/images/hosting/service/service-icon-one.webp"
import serviceImgTwo from "../../../common/assets/images/hosting/service/service-icon-two.webp"
import serviceImgThree from "../../../common/assets/images/hosting/service/service-icon-three.webp"
import serviceImgFour from "../../../common/assets/images/hosting/service/service-icon-four.webp"
import serviceImgFive from "../../../common/assets/images/hosting/service/service-img.webp"

export const data = {
    socialLinks: [
        {icon: <FaLinkedinIn/>, link: "https://www.linkedin.com"},
        {icon: <FaDribbble/>, link: "https://www.dribbble.com"},
        {icon: <FaFacebookF/>, link: "https://www.facebook.com"},
        {icon: <FaWhatsapp/>, link: "https://www.whatsapp.com"},
    ],
    team: [
        {
            image: EmployeeOne,
            altImage: "Our Team",
            designation: "Senior Developer",
            name: "Emily Clark",
            socialLinks: [
                {icon: <FaLinkedinIn/>, link: "https://www.linkedin.com"},
                {icon: <FaTwitter/>, link: "https://www.twitter.com"},
                {icon: <FaFacebookF/>, link: "https://www.facebook.com"},
                {icon: <FaWhatsapp/>, link: "https://www.whatsapp.com"},
            ],
        },
        {
            image: EmployeeTwo,
            designation: "Project Manager",
            altImage: "Our Team",

            name: "John Doe",
            socialLinks: [
                {icon: <FaLinkedinIn/>, link: "https://www.linkedin.com"},
                {icon: <FaTwitter/>, link: "https://www.twitter.com"},
                {icon: <FaFacebookF/>, link: "https://www.facebook.com"},
                {icon: <FaWhatsapp/>, link: "https://www.whatsapp.com"},
            ],
        },
        {
            image: EmployeeThree,
            designation: "UX/UI Designer",
            altImage: "Our Team",

            name: "Sarah Lee",
            socialLinks: [
                {icon: <FaLinkedinIn/>, link: "https://www.linkedin.com"},
                {icon: <FaDribbble/>, link: "https://www.dribbble.com"},
                {icon: <FaFacebookF/>, link: "https://www.facebook.com"},
                {icon: <FaWhatsapp/>, link: "https://www.whatsapp.com"},
            ],
        },
        {
            image: EmployeeFour,
            designation: "System Administrator",
            altImage: "Our Team",

            name: "James Smith",
            socialLinks: [
                {icon: <FaLinkedinIn/>, link: "https://www.linkedin.com"},
                {icon: <FaGithub/>, link: "https://www.github.com"},
                {icon: <FaFacebookF/>, link: "https://www.facebook.com"},
                {icon: <FaWhatsapp/>, link: "https://www.whatsapp.com"},
            ],
        },
    ],
    domainListOne: [
        {
            name: ".ninja",
            link: "/domain",
        },
        {
            name: ".reviews",
            link: "/domain",
        },
        {
            name: ".wiki",
            link: "/domain",
        },
        {
            name: ".rentals",
            link: "/domain",
        },
    ],
    domainListTwo: [
        {
            name: ".nyx",
            link: "/domain",
        },
        {
            name: ".vegas",
            link: "/domain",
        },
        {
            name: ".website",
            link: "/domain",
        },
        {
            name: ".app",
            link: "/domain",
        },
    ],
    ourServices: [
        {
            title: "Wordpress Hosting",
            image: serviceImgOne,
            content: "Optimized for WordPress, delivering fast, secure, and reliable performance tailored for your website.",
        },
        {
            title: "Shared Hosting",
            image: serviceImgTwo,
            content: "Affordable and beginner-friendly, it offers reliable performance for small websites and personal projects.",
        },
        {
            title: "Cloud Servers",
            image: serviceImgThree,
            content: "Experience scalable, high-performance cloud servers, perfect for growing businesses.",
        },
        {
            title: "Free Colocation ",
            image: serviceImgFour,
            content: "Secure, reliable colocation services with 24/7 support, ensuring optimal performance and uptime.",
        },
        {
            title: "Virtual Private Server",
            image: serviceImgFive,
            content: "Scalable and flexible, our VPS provides dedicated resources and control for growing businesses and applications.",
        },
        {
            title: "Content Delivery Network",
            image: serviceImgOne,
            content: "Boost your website speed with our free CDN, ensuring faster, reliable content delivery worldwide.",
        },

    ],

    navItems: [
        {link: "/", text: "Home"},
        {
            link: "/shared-hosting",
            text: "Hosting",
            subMenuType: "multi-layout",
            subMenu: [
                {
                    image: SharedHosting,
                    title: "Shared Hosting",
                    description: "Manage Shared Hosting",
                    link: "/shared-hosting",
                },
                {
                    image: DedicatedHosting,
                    title: "Dedicated Hosting",
                    description: "Hosting that gives you tools",
                    link: "/dedicated-hosting",
                },
                {
                    image: ResellerHosting,
                    title: "Reseller Hosting",
                    description: "Earn additional revenue",
                    link: "/reseller-hosting",
                },
                {
                    image: VpnHosting,
                    title: "Vps Hosting",
                    description: "",
                    link: "/vps-hosting",
                },
                {
                    image: WordpressHosting,
                    title: "Wordpress Hosting",
                    description: "WordPress Hosting speed",
                    link: "/wordpress-hosting",
                },
                {
                    image: CloudHosting,
                    title: "Cloud Hosting",
                    description: "Manage Cloud Hosting",
                    link: "/cloud-hosting",
                },
            ],
        },
        {link: "/domain", text: "Domain"},
        {
            link: "/support",
            text: "Help Center",
            subMenuType: "simple",
            subMenu: [
                {title: "Faq", link: "/faq"},
                {title: "Support", link: "/support"},
                {title: "Contact", link: "/contact-us"},
            ],
        },
    ],

    aboutFeatureItems: [
        {
            image: aboutImgThree,
            imageAlt: "About Section Image",
            infoTitle: "Guaranteed Results",
            infoContent: "Experience impactful results and expert support that drives your business forward, ensuring you achieve your goals confidently.",
        },
        {
            image: aboutImgFour,
            imageAlt: "About Section Image",
            infoTitle: "Quality Services",
            infoContent: "We deliver reliable, high-performance solutions with a focus on excellence and attention to detail, ensuring your business thrives confidently.",
        },
        {
            image: aboutImgFive,
            imageAlt: "About Section Image",
            infoTitle: "Dedicated 24/7 Support",
            infoContent: "Get 24/7 expert assistance and solutions from our dedicated support team for seamless setup, troubleshooting, and ongoing assistance.",
        },
    ],
    bannerFeatureItems: [
        {bannerSpan: "1M+", bannerTitle: "Active Website"},
        {bannerSpan: "500K", bannerTitle: "Worldwide Website"},
        {bannerSpan: "48+", bannerTitle: "Web Apps"},
    ],
    blogItems: [
        {
            image: BlogImg,
            link: "/blog-item",
            title: "How Does Website Hosting Work?",
            publishedAt: "June 16, 2024",
            cat: "Wordpress",
            commentsCount: 0,
            buttonText: "View Full Post",
        },
        {
            image: BlogImgTwo,
            link: "/blog-item",
            title: "How can I Host My Own Website?",
            publishedAt: "June 18, 2024",
            cat: "Wordpress",
            commentsCount: 1,
            buttonText: "View Full Post",
        },
        {
            image: BlogImgThree,
            link: "/blog-item",
            title: "Do You Offer a Script Auto-Installer?",
            publishedAt: "June 20, 2024",
            cat: "Wordpress",
            commentsCount: 2,
            buttonText: "View Full Post",
        },
    ],
    ctaItems: [
        {
            image: ctaImg,
            imageAlt: "CTA image",
            title: "30 Days Refund",
            content:
                "Share processes an data secure lona need to know basis without the need.",
            buttonText: "We don't compromise",
        },
        {
            image: ctaImgTwo,
            imageAlt: "CTA image",
            title: "Build and protect your brand",
            content:
                "Share processes an data secure lona need to know basis without the need.",
            buttonText: "Know More",
        },
    ],
    footerAcceptedPayments: [JCB, MasterCard, Paypal, Visa],
    domainList: [
        {name: ".com", price: "$5.99", link: "/domain"},
        {name: ".in", price: "$3.49", link: "/domain"},
        {name: ".org", price: "$6.99", link: "/domain"},
        {
            name: ".net",
            price: "$8.99",
            link: "/domain",
        },
        {
            name: ".biz",
            price: "$7.49",
            link: "/domain",
        },
        {
            name: ".app",
            price: "$4.99",
            link: "/domain",
        },
    ],
    teamList: [
        {
            image: EmployeeOne,
            altImage: "Our Team",
            designation: "Senior Developer",
            name: "Emily Clark",
            socialLinks: [
                {icon: <FaLinkedinIn/>, link: "https://www.linkedin.com"},
                {icon: <FaTwitter/>, link: "https://www.twitter.com"},
                {icon: <FaFacebookF/>, link: "https://www.facebook.com"},
                {icon: <FaWhatsapp/>, link: "https://www.whatsapp.com"},
            ],
        },
        {
            image: EmployeeTwo,
            designation: "Project Manager",
            altImage: "Our Team",

            name: "John Doe",
            socialLinks: [
                {icon: <FaLinkedinIn/>, link: "https://www.linkedin.com"},
                {icon: <FaTwitter/>, link: "https://www.twitter.com"},
                {icon: <FaFacebookF/>, link: "https://www.facebook.com"},
                {icon: <FaWhatsapp/>, link: "https://www.whatsapp.com"},
            ],
        },
        {
            image: EmployeeThree,
            designation: "UX/UI Designer",
            altImage: "Our Team",

            name: "Sarah Lee",
            socialLinks: [
                {icon: <FaLinkedinIn/>, link: "https://www.linkedin.com"},
                {icon: <FaDribbble/>, link: "https://www.dribbble.com"},
                {icon: <FaFacebookF/>, link: "https://www.facebook.com"},
                {icon: <FaWhatsapp/>, link: "https://www.whatsapp.com"},
            ],
        },
        {
            image: EmployeeFour,
            designation: "System Administrator",
            altImage: "Our Team",

            name: "James Smith",
            socialLinks: [
                {icon: <FaLinkedinIn/>, link: "https://www.linkedin.com"},
                {icon: <FaGithub/>, link: "https://www.github.com"},
                {icon: <FaFacebookF/>, link: "https://www.facebook.com"},
                {icon: <FaWhatsapp/>, link: "https://www.whatsapp.com"},
            ],
        },
    ],
    testimonialItems: [
        {
            image: ClientImageOne,
            infoContent:
                "Partnering with this company has transformed our online presence. Their hosting services are fast, secure, and incredibly reliable. The support team is always available, ensuring our website runs smoothly without any issues.",
            title: "Jason Reynolds",
            semiTitle: "CEO, TechWave Innovations",
        },
        {
            image: ClientImageTwo,
            infoContent:
                "Exceptional service and reliability! Our business relies heavily on uptime, and they've consistently delivered. Their cloud solutions are powerful and scalable, perfectly suiting our growing needs.",
            title: "Laura Kim",
            semiTitle: "COO, Nexus Global",
        },
        {
            image: ClientImageThree,
            infoContent:
                "Switching to their services was the best decision we made. Our website is faster, more secure, and their support team is incredibly responsive. We've seen a significant improvement in our online performance.",
            title: "Daniel Lewis",
            semiTitle: "Founder, NextGen Ventures",
        },
    ],
    pricing: [
        {
            type: "basic",
            price: {monthly: "10", yearly: "100"},
            description: "Affordable entry-level hosting for small websites, offering essential features and reliability.",
            features: [
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "10 GB SSD Storage",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "100 GB Bandwidth",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "1 Website",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Free SSL Certificate",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "5 Email Accounts",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "1 Database",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "24/7 Support",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Daily Backups",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Free Website Builder",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Standard Performance",
                },
            ],
            link: "#",
            isPopular: false,
        },
        {
            isPopular: true,
            type: "deluxe",
            price: {monthly: "25", yearly: "250"},
            description: "Advanced hosting with enhanced performance, security, and support for growing businesses.",
            features: [
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "50 GB SSD Storage",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "500 GB Bandwidth",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "5 Websites",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Free SSL Certificate",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Unlimited Email Accounts",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "5 Databases",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Priority Support",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Daily Backups",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Free Website Builder",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Enhanced Performance",
                },
            ],
            link: "#",
        },
        {
            isPopular: false,

            type: "enterprise",
            price: {monthly: "100", yearly: "1200"},
            description: "High-performance hosting with dedicated resources and customized solutions for large-scale operations.",
            features: [
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "200 GB SSD Storage",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Unlimited Bandwidth",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Unlimited Websites",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Free SSL Certificate",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Unlimited Email Accounts",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Unlimited Databases",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Dedicated Support",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Hourly Backups",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Free Website Builder",
                },
                {
                    icon: <FaCheck size={14}/>,
                    featureItem: "Maximum Performance",
                },
            ],

            link: "#",
        },
    ],
    faq: [
        {
            title: "Why buy a domain name from us? ",
            content:
                "Buying a domain from us ensures reliable service, competitive pricing, secure management, and 24/7 expert support for your website.",
        },
        {
            title: "How does domain registration work?",
            content:
                "Domain registration involves selecting a unique domain name, checking its availability, and registering it through a registrar to secure ownership.",
        },
        {
            title: "Why is domain name registration required?",
            content:
                "Domain name registration is required to secure a unique web address, establish online presence, and ensure exclusive ownership.",
        },
        {
            title: "How long does domain name registration take?",
            content:
                "Domain registration usually takes just a few minutes, with the domain becoming active within 24-48 hours after registration.",
        },
    ],
    blogItemInfo: {
        title: "How Does Website Hosting Work?",
        content: (
            <>
                <p>
                    Website hosting is the backbone of your online presence,
                    enabling your website to be accessible to users across the
                    internet.
                </p>
                <p>
                    Website hosting is the backbone of your online presence,
                    enabling your website to be accessible to users across the
                    internet. Understanding how website hosting works is
                    essential for anyone looking to establish a digital
                    footprint, whether it’s a personal blog, a business
                    website, or an online store. In essence, website hosting
                    involves storing your website’s files and data on a
                    server, making them available to visitors who type in your
                    domain name.
                </p>
                <p>
                    Server basics a server is a powerful computer that’s
                    always connected to the internet. Hosting companies
                    maintain these servers in data centers, equipped with
                    high-speed internet connections, backup power supplies,
                    and security measures to ensure continuous website
                    availability.
                </p>
                <p>
                    Uploading Website Files: When you create a website, you
                    generate various files such as HTML, CSS, JavaScript,
                    images, and videos. These files collectively form your
                    website’s content. These files need to be uploaded to a
                    server for others to access.
                </p>
                <p>
                    Domain Name System (DNS): Every website has an associated
                    domain name (e.g., www.example.com). When a user enters
                    your domain name in their web browser, the browser sends a
                    request to a Domain Name System (DNS) server to translate
                    the human-readable domain into an IP address, which is a
                    unique numerical identifier for a server.
                </p>
                <p>
                    Hosting Servers and IP Address: The DNS server directs the
                    request to the hosting company’s server associated with
                    your domain name. Each server has an IP address. Think of
                    this like the street address of a physical location on the
                    internet.
                </p>
                <p>
                    {" "}
                    Retrieving Website Content: Once the browser knows the IP
                    address, it connects to the hosting server and requests
                    the website’s files. The server then sends the requested
                    files back to the browser, which assembles and displays
                    the web page to the user.
                </p>
            </>
        ),
    },
}
