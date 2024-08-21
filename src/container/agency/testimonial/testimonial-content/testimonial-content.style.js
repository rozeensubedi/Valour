import styled from "styled-components";
import bgImage from "../../../../common/assets/images/agency/pattern/bg-highlights.webp"

const TestimonialContentStyle = styled.div`
    .testimonial-content-area {
        position: relative;
        width: 65%;
        margin-left: auto;
        margin-right: 1rem;
        padding: 8rem 4rem;
        margin-top: 15rem;
        z-index: 2;
    }

    .testimonial-content-area:before {
        content: "";
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        bottom: 0;
        background: var(--site-seconadary-bg-color) url(${bgImage}) no-repeat;
        background-size: cover;
        z-index: -1;
    }

    .testimonial-content-area .testimonial-content {
        font-size: var(--site-font-size-small);
        margin-bottom: 3rem;
        padding-bottom: 1.5rem;
        color: #dad6d6;
        font-weight: 300;
        line-height: 1.8;
    }

    .slick-dots {
        bottom: -2.5rem;
        position: absolute;
    }

    .slick-dots li {
        width: 0.7rem;
        height: 0.7rem;
        border-radius: 50%;
        border: 0.1rem solid var(--site-primary-color);
        display: inline-block;
        margin: 0 0.5rem;
        padding: 0;
        position: relative;
    }

    .slick-dots .slick-active {
        background: var(--site-primary-color);
    }

    .testimonial-content-area::after {
        content: "";
        position: absolute;
        left: -1rem;
        top: -1rem;
        right: -1rem;
        bottom: -1rem;
        background: -webkit-gradient(
                linear,
                left top,
                right top,
                from(#ff6809),
                color-stop(50%, #ffc709),
                to(#ffe709)
        );
        background: -webkit-linear-gradient(left, #ff6809, #ffc709, #ffe709);
        background: -o-linear-gradient(left, #ff6809, #ffc709, #ffe709);
        background: linear-gradient(to right, #ff6809, #ffc709, #ffe709);
        z-index: -4;
    }


    @media only screen and (max-width: 991px) {
        .testimonial-content-area {
            margin-top: 0;
            width: 100%;
            margin-right: auto;
        }

    }
    @media only screen and (min-width: 992px) and (max-width: 1400px) {
        .testimonial-content-area {
            width: 90%;
        }
    }
`;

export default TestimonialContentStyle;