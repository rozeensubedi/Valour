import styled from "styled-components"

const FooterStyleWrapper = styled.footer`
    .footer-branding .brand-logo img {
        max-height: 6rem;
        max-width: 32rem;
        height: inherit;
        width: inherit;
    }

    .site-footer-section p {
        font-size: var(--site-font-size-normal);
        margin-bottom: 2rem;
        color: #6d7c90;
    }

    .site-footer-section .column-4:first-child {
        padding-right: 4rem;
    }

    .site-payment-gateway {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.5rem;
    }

    .site-payment-gateway img {
        width: 5rem;
        height: 5rem;
        object-fit: contain;
    }

    .footer-list-items {
        margin: 0;
        padding: 0;
        list-style-type: none;
    }

    .footer-list-items li {
        margin-bottom: 0.5rem;
        padding-bottom: 0.5rem;
    }

    .footer-list-items a {
        color: #6d7c90;
    }

    .footer-list-items a:hover {
        color: var(--site-primary-color);
    }

    .social-links {
        display: flex;
        justify-content: flex-start;
        gap: 2rem;
    }

    .social-links a {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 3.5rem;
        height: 3.5rem;
        background: var(--site-primary-color);
        border-radius: 50%;
        margin-top: 0.5rem;
    }

    .social-links svg {
        fill: #fff;
    }

    .social-links a:hover {
        background: #fff;
        border: 0.1rem solid #6d7c90;
    }

    .social-links a:hover svg {
        fill: var(--site-primary-color);
    }
        .footer-bottom{
        border-top: 1px solid #f4f4f4;
        margin-top: 3rem;
        padding-top: 3rem;
        }
        .footer-bottom .column-6:last-child{
           text-align: right;
        }
`

export default FooterStyleWrapper
