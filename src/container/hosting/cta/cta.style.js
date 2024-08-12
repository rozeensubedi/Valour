import styled from "styled-components"

export const CtaStyle = styled.section`
    position: relative;
    padding-top: 12rem;
    padding-bottom: 18rem;
    margin-bottom: 11.6rem;
    color: var(--site-alt-text-color);
    background: linear-gradient(
            278deg,
            rgba(2, 0, 36, 1) 0%,
            rgba(68, 68, 247, 1) 0%,
            rgba(5, 109, 187, 1) 46%,
            rgba(0, 212, 255, 1) 89%
    );

    .cta-section-info {
        display: flex;
        gap: 3rem;
        justify-content: space-between;
        align-items: center;
        padding: 2rem;
        background-color: #18186a;
    }

    .cta-image img {
        width: 25rem;
        height: 20rem;
        object-fit: contain;
    }

    .cta-section-content {
        position: absolute;
        bottom: -15rem;
        left: 0;
        width: 100%;
    }

    .cta-button {
        text-align: right;
        padding-right: 2rem;
    }

    @media only screen and (max-width: 991px) {
        .cta-button {
            display: none;
        }
    }
    @media only screen and (max-width: 767px) {
        .cta-button {
            display: none;
        }

        .cta-section-content {
            position: relative;
            bottom: 0;
            margin-top: 5rem;
        }

        .site-section.site-cta-section {
            padding: 10rem 0;
        }
    }
`
