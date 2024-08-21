import styled from "styled-components"

export const ContactUsStylingWrapper = styled.section`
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

    input[type="text"],
    textarea {
        border-radius: 0;
        border-width: 0 0 0.2rem 0;
        border-color: var(--site-border-color);
        outline: none;
        margin-bottom: 4.5rem;
        padding: 2rem 0;
    }

    .site-contact-section {
        position: relative;
    }

    .site-contact-section:before {
        background-color: var(--site-seconadary-bg-color);
    }

    .site-contact-section:before {
        content: '';
        display: block;
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        bottom: 0;
    }


    @media only screen and (min-width: 1200px) {
        .site-contact-section:before {
            left: 7rem;
            right: 0;
        }
    }

    .site-contact-section .column.column-7 {
        padding-right: 5rem;
    }

    .site-contact-section .column.column-5 {
        padding-left: 5rem;
    }

    .contact-detail-info {
        margin-top: 5rem;
    }

    .contact-detail-info .contact-info-group,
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

    @media only screen and (max-width: 600px) {
        .contact-detail-info .contact-info-group,
        .contact-detail-info .contact-social-links {
            gap: 1rem;
            align-items: start;
            flex-direction: column;
        }
    }
    @media only screen and (max-width: 991px) {
        .site-contact-section .column.column-5 {
            padding-left: 1.5rem;
            margin-top: 4rem;
        }

        .site-contact-section .column.column-7 {
            padding-right: 1.5rem;
        }
    }
    @media only screen and (min-width: 992px) and (max-width: 1300px) {
        .site-contact-section .column.column-5 {
            padding-left: 2rem;
        }

        .site-contact-section .column.column-7 {
            padding-right: 2rem;
        }

        .contact-detail-info .contact-info-group,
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
