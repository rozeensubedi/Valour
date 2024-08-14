import styled from "styled-components"

const AboutStyle = styled.section`
    .about-image,
    .about-left-content {
        position: relative;
    }

    .about-left-content {
        padding-bottom: 12rem;
    }

    .about-image img {
        width: 100%;
        object-fit: cover;
    }

    .about-image-one img {
        height: 55rem;
    }

    .about-image-one:before {
        content: "";
        position: absolute;
        top: -2rem;
        left: -2.5rem;
        width: 95%;
        height: 95%;
        background-color: rgb(244, 239, 255);
        z-index: -1;
    }

    .about-image-two:after {
        content: "";
        position: absolute;
        bottom: -2rem;
        right: -2.5rem;
        width: 90%;
        height: 90%;
        background-color: rgb(244, 239, 255);
        z-index: -1;
    }

    .about-image-two:before {
        content: "";
        position: absolute;
        top: 0;
        right: 0;
        width: 100%;
        height: 100%;
        border-top: 1.3rem solid #fff;
        border-left: 1.3rem solid #fff;
    }

    .about-image-two img {
        height: 40rem;
    }

    .about-image.about-image-one {
        margin-right: 20rem;
    }

    .about-image-two {
        position: absolute;
        bottom: 0;
        right: 8rem;
        width: 55%;
    }

    .about-feature-list {
        width: 90%;
    }

    .about-feature-details {
        display: flex;
        gap: 3rem;
        align-items: baseline;
        margin-bottom: 3rem;
    }

    .about-feature-details .featured-icons {
        overflow: hidden;
        position: relative;
        width: calc(100% * 1 / 5);
        margin: 0;
    }

    .about-feature-details .featured-info {
        flex: 1;
        min-width: 1px;
    }

    .about-feature-details .featured-icons img {
        width: 100%;
        height: 12rem;
        background: linear-gradient(90deg, var(--site-primary-color) -2.17%, var(--site-secondary-color) 100%);
        border-radius: 5rem 0.5rem 5rem 0.5rem;
        padding: 2rem;
        object-fit: contain;
    }

    @media only screen and (max-width: 1200px) {
        .about-left-content {
            margin-bottom: 8rem;
        }
    }
    @media only screen and (max-width: 767px) {
        .about-image-two {
            position: relative;
            bottom: 0;
            right: 0;
            width: 100%;
        }

        .about-image.about-image-one {
            margin-right: 0;
        }

        .about-image-two:before {
            border-left: none;
        }

        .about-feature-list {
            width: 100%;
        }
    }
`
export default AboutStyle
