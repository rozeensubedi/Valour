import styled from "styled-components"

export const AboutStyle = styled.div`
    .about-image img {
        width: 100%;
        object-fit: cover;
    }

    .about-image-one img {
        height: 60rem;
    }

    .about-image-two img {
        height: 35rem;
    }

    .about-section-image,
    .about-image-one {
        position: relative;
    }

    .about-image.about-image-two {
        margin-top: 3rem;
    }

    @media only screen and (min-width: 1201px) {
        .column.column-6:first-child {
            padding-right: 6rem;
            align-self: center;
        }

        .column.column-6:last-child {
            padding-left: 6rem;
        }
    }
    @media only screen and (max-width: 767px) {
        .about-image-one img {
            height: 45rem;
        }

        .about-image-two img {
            height: 30rem;
        }
    }
    @media only screen and (min-width: 601px) {
        .about-image-one {
            margin-left: 14rem;
            margin-bottom: 5rem;
        }

        .about-image-one:before {
            content: "";
            position: absolute;
            border: 1rem solid var(--site-primary-bg-color);
            top: -3rem;
            left: -3rem;
            width: 100%;
            height: 100%;
        }

        .about-image-two {
            position: absolute;
            bottom: -5.5rem;
            left: 0;
            width: 53%;
            z-index: 10;
        }
    }
`
