import styled from "styled-components"

export const FooterStylingWrapper = styled.div`
    .site-footer-section {
        background: var(--site-seconadary-bg-color);
        color: var(--site-alt-text-color);
        padding: 10rem 0;
    }

    .site-footer-section .site-title-medium {
        word-spacing: 0.8rem;
        margin-bottom: 2rem;
    }

    .site-footer-section p {
        padding-right: 2rem;
    }

    .footer-list {
        margin-bottom: 0;
        padding-left: 0;
        list-style-type: none;
        margin-left: 0 !important;
    }

    .footer-list li {
        padding-bottom: 0.5rem;
        margin-bottom: 0.5rem;
    }

    .footer-list a {
        color: var(--site-alt-text-color);
        display: inline-block;
        outline: 0 !important;
    }

    .social-links {
        list-style: none;
        display: flex;
        justify-content-flex-start;
        margin: 0;
        padding: 0;
        gap: 5px

    }

    .social-links li {
        padding: 10px;
        background-color: #fff;
        border-radius: 50px;

    }

    .social-links a {
        color: #333;
        display: flex;
        align-items: center;
        justify-content: center;
    }
`
