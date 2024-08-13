import styled from "styled-components"

export const ContactUsStyleWrapper = styled.section`
    .form-group {
        padding-bottom: 2rem;
        text-align: left;
        transition: all 0.5s ease-in-out 0s;
    }

    .form-group input,
    .form-group textarea {
        padding: 1rem 0;
        width: 100%;
        height: 6rem;
        color: #333;
        border-radius: 0;
        font-size: var(--site-font-size-normal);
        font-weight: 400;
        background: transparent;
        margin-bottom: 3rem;
        border-width: 0 0 0.1rem 0;
        border: none;
        outline: none;
        border-bottom: 0.2rem solid #eee;
    }

    .form-group input:focus,
    .form-group textarea:focus {
        border-width: 0 0 0.2rem 0;
        border-bottom-color: var(--site-primary-color);
    }

    .form-group textarea {
        height: 10rem;
    }

    form input[type="submit"] {
        border-bottom: none !important;
        background-color: var(--site-primary-color);
        color: var(--site-alt-text-color);
        padding: 1.5rem 3rem;
        border: 0.1rem solid var(--site-primary-color);
        height: 100%;
        font-size: var(--site-font-size-normal);
        font-weight: 600;
        cursor: pointer;
        transition: all 0.5s ease-in-out 0s;
        display: block;
    }

    form input[type="submit"]:hover {
        background-color: var(--site-bg-color);
        color: #333;
    }

    .content-image {
        margin-right: -45rem;
    }

    .content-right-info {
        display: flex;
        height: 100%;
        justify-content: space-between;
        flex-direction: column;
        align-items: center;
        padding: 4rem 2rem;
        font-size: var(--site-font-size-small);
        font-weight: 700;
        line-height: 1.4;
        color: var(--site-alt-text-color);
        background-color: var(--site-primary-color);
    }

    tspan {
        font-size: 1rem;
        letter-spacing: 0.4rem;
        word-spacing: 0.6rem;
        text-transform: uppercase;
        fill: #fff;
    }

    .content-right-info > svg {
        position: absolute;
        top: 170px;
        width: 4rem;
        height: 4rem;
    }

    .send-message {
        border-radius: 0.4rem;
        box-shadow: -4px 4px 0px 0px #e3e9ed;
    }

    @media only screen and (max-width: 1200px) {
        .content-image {
            margin-right: 0;
            height: 100%;
        }

        .content-image img {
            height: 100%;
            object-fit: cover;
        }

        .column-row-collapse {
            margin: 0 -1.5rem;
        }
    }

    .rotating-curved-text {
        -webkit-animation: spin 6s linear infinite;
        -moz-animation: spin 6s linear infinite;
        animation: spin 6s linear infinite;
    }

    @-moz-keyframes spin {
        100% {
            -moz-transform: rotate(360deg);
        }
    }
    @-webkit-keyframes spin {
        100% {
            -webkit-transform: rotate(360deg);
        }
    }
    @keyframes spin {
        100% {
            -webkit-transform: rotate(360deg);
            transform: rotate(360deg);
        }
    }
`
