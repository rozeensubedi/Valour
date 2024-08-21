import styled from "styled-components"

export const FooterStylingWrapper = styled.div`
    .site-footer-section {
        background-color: var(--color-darkest);
        background-image: -webkit-gradient(linear, left bottom, left top, from(var(--color-black)), to(var(--color-blacker)));
        background-image: linear-gradient(0deg, var(--color-black), var(--color-blacker));
        color: var(--site-alt-text-color);
        position: relative;
        padding-bottom: 12rem;
        padding-top: 12rem;
        z-index: 1;
    }

    .site-footer-area{
        position: relative;
        z-index: 1; 
    }
    
    .footer-top-area{
        margin-bottom: 10rem;
    }

    .footer-logo {
        width: 100%;
        padding: 2rem 0;
    }

    .footer-logo > img {
        width: 35rem;
        object-fit: cover;
    }

    .footer-logo:after {
        content: "";
        width: 100%;
        display: block;
        height: 1rem;
        border-bottom: 1px solid #fff;
        border-right: 1px solid #fff;
        margin-top: 1rem;
    }

    .footer-bottom {
        padding: 2rem 0;
    }

    .column > p {
        text-align: right;
    }

    .quick-link-wrapper {
        display: flex;
        gap: 5rem;
        margin: 0;
        padding: 0;
    }

    .quick-link-item a,
    .column > p {
        font-weight: 200;
        transition: all 0.5s ease-in;
    }

    .footer-bottom a:hover {
        color: var(--site-primary-color);
        border-bottom: 1px solid var(--site-primary-color);
    }

    .quick-link-item {
        position: relative;
    }

    .quick-link-item:not(:first-child):before {
        content: ".";
        display: inline;
        position: absolute;
        left: -24px;

        background: none;
        border: none;
        -webkit-border-radius: 0;
        border-radius: 0;

        font-size: 16px;
        line-height: 1.5em;
        opacity: 1;
        color: inherit;
    }

    .column {
        align-self: center;
    }

    .footer-bottom * {
        color: #fff;
    }

    .column > p > a {
        border-bottom: 1px solid #fff;
    }

    .header-text {
        position: relative;
        display: inline-block;
        margin-top: 0;
        text-transform: uppercase;
        letter-spacing: 0.3rem;
        font-size: var(--site-font-size-normal);
        margin-left: 1.5rem;
        font-weight: 600;
        line-height: 3rem;
        color: var(--site-primary-color);
    }

    .contact-section-header {
        display: flex;
        align-items: center;
        position: relative;
        margin-bottom: 1rem;
    }

    .contact-us-header-circle {
        animation: zoom-style 0.7s infinite linear alternate;
    }

    .contact-form-section input[type="text"],
    .contact-form-section textarea {
        background: transparent;
        border-radius: 0;
        border-width: 0 0 0.1rem 0;
        border-color: var(--site-border-color);
        outline: none;
        margin-bottom: 4.5rem;
        padding: 2rem 0;
    }


    .email-wrapper a {
        color: var(--site-primary-color);
        border-bottom: 1px solid var(--site-primary-color);
    }


    .footer-top-area .column.column-7 {
        padding-right: 5rem;
    }

    .footer-top-area .column.column-5 {
        padding-left: 5rem;
    }

    .contact-detail-info {
        margin-top: 5rem;
    }

    .contact-detail-info .contact-social-links {
        display: flex;
        gap: 4rem;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1rem;
    }

    .contact-social-links p {
        margin: 0;
    }

    .contact-detail-info .social-links {
        display: flex;
        gap: 2rem;
        justify-content: flex-start;
        align-items: center;
    }

    .error-message-container {
        display: flex;
        padding: 2rem;
        align-items: center;
        gap: 2rem;
        background-color: #ffcccc;
        border: 0.1rem solid #ff9999;
        color: #d01313;
        margin-bottom: 3rem;
    }

    .error-message-container p {
        margin: 0 !important;
        color: #d01313;
    }

    //

    @media only screen and (max-width: 1200px) {
        .column > p {
            text-align: left;
        }
    }
    @media only screen and (max-width: 600px) {
        .contact-detail-info .contact-social-links {
            gap: 1rem;
            align-items: start;
            flex-direction: column;
        }
    }
    @media only screen and (max-width: 991px) {
        .footer-top-area .column.column-5 {
            padding-left: 1.5rem;
            margin-top: 4rem;
        }

        .footer-top-area .column.column-7 {
            padding-right: 1.5rem;
        }
    }
    @media only screen and (min-width: 992px) and (max-width: 1300px) {
        .footer-top-area .column.column-5 {
            padding-left: 2rem;
        }

        .footer-top-area .column.column-7 {
            padding-right: 2rem;
        }

        .contact-detail-info .contact-social-links {
            gap: 1rem;
            align-items: start;
            flex-direction: column;
        }
    }
    @keyframes zoom-style {
        0% {
            -webkit-transform: scale(1.1);
            transform: scale(1.1);
        }
        100% {
            -webkit-transform: scale(1.5);
            transform: scale(1.5);
        }
    }
`
