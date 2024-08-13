import styled from "styled-components"
import TestimonialShape from "../../../common/assets/images/hosting/testimonials/testimonial-shape.webp"

export const TestimonialStyle = styled.section`
    .site-section.site-testimonial-section {
        background-color: #FBF8D5;
    }

    .testimonial-section-content {
        display: grid;
        grid-template-columns: 1.12fr 2fr;
        gap: 4rem;
        align-items: flex-end;
        overflow: hidden;
    }

    .testimonial-image {
        border-radius: 1rem;
        height: 62rem;
        overflow: hidden;
        display: flex;
        align-items: end;
    }

    .testimonial-header {
        position: relative;
        display: inline-block;
        translate: none;
        rotate: none;
        scale: none;
        transform: translate(0px, 0px);
        color: inherit;
        opacity: 1;
        -webkit-text-stroke: 0px white;
    }

    .testimonial-image img {
        transform: translateY(100%);
        transition: 1000ms cubic-bezier(0.08, 0.28, 0.37, 0.9);
    }

    .swiper-slide-active .testimonial-image img {
        transform: translateY(0%);
    }

    .testimonial-image {
        background-image: url(${TestimonialShape});
        background-size: cover;
        background-position: 50%;
        background-repeat: no-repeat;
    }

    .testimonial-info {
        background: #fff;
        border-radius: 1rem;
        padding: 5rem 8rem;
        margin-left: 5rem;
        position: relative;
        transform: translateX(106%);
        transition: 1000ms cubic-bezier(0.08, 0.28, 0.37, 0.99);
    }

    .testimonial-info p {
        font-size: 2rem;
    }

    .swiper-slide-active .testimonial-info {
        transform: translateX(0%);
    }

    .testimonial-info svg:first-child {
        position: absolute;
        top: 9rem;
        left: -6rem;
        width: 10rem;
        height: 10rem;
        color: #fff;
    }

    .testimonial-info svg:nth-child(2) {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        opacity: 0.8;
        width: 16rem;
        height: 16rem;
        color: #d7c5eb;
        z-index: -1;
    }

    .swiper-pagination-bullet img {
        width: 10rem;
        height: 10rem;
        object-fit: contain;
    }

    .custom-pagination {
        position: absolute;
        top: 15% !important;
        left: 42% !important;
        cursor: pointer;
        z-index: 1;
    }

    .custom-bullet {
        cursor: pointer;
        display: inline-block;
        width: 10rem;
        height: 10rem;
        opacity: 1;
        margin-right: 2rem !important;
        border-radius: 50%;
        background-color: #ddd;
    }

    .swiper-pagination-bullet-active.custom-bullet {
        border: 0.2rem solid var(--site-primary-color);
    }

    .swiper-button-prev,
    .swiper-button-next {
        width: 4rem;
        height: 4rem;
        background-color: var(--site-primary-color);
        color: var(--site-alt-text-color);
        padding: 1rem;
        border-radius: 50%;
    }

    @media only screen and (min-width: 1141px) {
        .swiper-button-prev {
            top: 25%;
            left: auto;
            right: 4%;
        }

        .swiper-button-next {
            top: 25%;
            left: auto;
            right: 0%;
        }
    }
    @media only screen and (max-width: 1140px) {
        .testimonial-section-content {
            grid-template-columns: auto;
        }

        .custom-pagination,
        .testimonial-info svg:first-child {
            display: none;
        }

        .testimonial-image img {
            height: 45rem;
            margin: 0 auto;
        }

        .testimonial-image {
            height: 100%;
        }

        .testimonial-info {
            margin-left: 0;
            padding: 2rem;
        }
    }
`
