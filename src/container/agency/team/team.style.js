import styled from "styled-components"
export const TeamStyle = styled.div`
    .site-team-section .team-panel {
        display: flex;
        flex-wrap: wrap;
    }
    .site-team-section .column-6 p {
        padding: 0 5rem;
    }
    .icon-shape {
        background-color: transparent;
        background-image: linear-gradient(180deg, #d5d5d540 0%, #d5d5d540 100%);
        background-size: 0%;
    }
    .icon-shape:before {
        content: "";
        top: 50%;
        right: 66%;
        width: 10em;
        height: 10em;
        position: absolute;
        transform: translate(-50%, -50%);
        background: inherit;
        border-radius: 50%;
        z-index: 0;
        background-size: 100%;
    }
    .expandable-image {
        height: 55rem;
        flex: 1;
        overflow: hidden;
        width: 100%;
        margin-right: 2rem;
        transition: 0.8s cubic-bezier(0.29, 0, 0.2, 1);
        background-position: center center;
        background-repeat: no-repeat;
        background-size: cover;
        position: relative;
    }
    .expanded-image {
        flex: 2;
    }
    .team-person-name {
        position: absolute;
        bottom: 0;
        padding: 1rem 0 3rem 2rem;
        background-color: #f6f6f6;
        transform: rotate(180deg) translateY(-1px);
        writing-mode: vertical-rl;
        text-align: start;
        display: flex;
        align-items: center;
        z-index: 2;
    }
    .team-person-name h3 {
        margin: 0;
    }
    .expandable-image:before {
        content: "";
        position: absolute;
        top: 0;
        right: 0;
        left: 0;
        bottom: 0;
        display: block;
        background-color: rgba(0, 0, 0, 0.3);
    }
    .team-content-detail {
        position: absolute;
        bottom: -50rem;
        left: 0;
        color: var(--site-alt-text-color);
        z-index: 2;
        background: transparent;
        vertical-align: baseline;
        transition: 0.5s cubic-bezier(0.7, 0, 0.3, 1);
        opacity: 1;
        padding: 0 clamp(0.625rem, 0.1923rem + 1.9231vw, 2.5rem);
        margin: 0 0 10px;
    }
    .expanded-image-content p {
        max-width: 35rem;
        width: 100%;
    }
    .expanded-image-content {
        bottom: 3rem;
        left: 5rem;
    }
    .social-links-selected {
        bottom: 0;
        opacity: 1;
    }
    .team-social-share {
        display: flex;
        position: relative;
        flex-wrap: wrap;
        height: 32px;
        cursor: pointer;
    }
    .share-icons {
        position: absolute;
        left: 1rem;
        bottom: -1rem;
        background-color: var(--site-primary-color);
        width: 4rem;
        height: 4rem;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        content: "";
        -webkit-transition: all 0.3s linear;
        -moz-transition: all 0.3s linear;
        -ms-transition: all 0.3s linear;
        -o-transition: all 0.3s linear;
        transition: all 0.3s linear;
    }
    .team-social-share .team-social-share-icon {
        position: absolute;
        top: 0;
        left: 0;
        z-index: 1;
        display: block;
        visibility: hidden;
        padding-top: 2px;
        padding-bottom: 2px;
        text-align: center;
        opacity: 0;
        color: var(--site-alt-text-color);
        -webkit-transition: all 0.3s linear;
        -moz-transition: all 0.3s linear;
        -ms-transition: all 0.3s linear;
        -o-transition: all 0.3s linear;
        transition: all 0.3s linear;
        -webkit-transition-delay: 0s;
        transition-delay: 0s;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
    }
    .team-social-share span {
        background-color: var(--site-primary-color);
        width: 4rem;
        height: 4rem;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
    }
    .team-social-share:hover .team-social-share-icon {
        z-index: 0;
        visibility: visible;
        opacity: 1;
        pointer-events: auto;
    }
    .team-social-share .team-social-share-icon:nth-child(1) {
        -webkit-transform: translate3d(60px, 0, 0);
        -moz-transform: translate3d(60px, 0, 0);
        -ms-transform: translate3d(60px, 0, 0);
        -o-transform: translate3d(60px, 0, 0);
        transform: translate3d(60px, 0, 0);
    }
    .team-social-share:hover .team-social-share-icon:nth-child(1) {
        -webkit-transition: all 0.3s linear;
        -moz-transition: all 0.3s linear;
        -ms-transition: all 0.3s linear;
        -o-transition: all 0.3s linear;
        transition: all 0.3s linear;
    }
    .team-social-share .team-social-share-icon:nth-child(2) {
        z-index: 2;
        -webkit-transform: translate3d(60px, 0, 0);
        -moz-transform: translate3d(60px, 0, 0);
        -ms-transform: translate3d(60px, 0, 0);
        -o-transform: translate3d(60px, 0, 0);
        transform: translate3d(60px, 0, 0);
    }
    .team-social-share:hover .team-social-share-icon:nth-child(2) {
        -webkit-transition: all 0.3s linear;
        -moz-transition: all 0.3s linear;
        -ms-transition: all 0.3s linear;
        -o-transition: all 0.3s linear;
        transition: all 0.3s linear;
        -webkit-transition-delay: 0.1s;
        transition-delay: 0.1s;
        -webkit-transform: translateX(110px);
        -moz-transform: translateX(110px);
        -ms-transform: translateX(110px);
        -o-transform: translateX(110px);
        transform: translateX(110px);
    }
    .team-social-share .team-social-share-icon:nth-child(3) {
        z-index: 3;
        -webkit-transform: translateX(110px);
        -moz-transform: translateX(110px);
        -ms-transform: translateX(110px);
        -o-transform: translateX(110px);
        transform: translateX(110px);
    }
    .team-social-share:hover .team-social-share-icon:nth-child(3) {
        -webkit-transition-delay: 0.2s;
        transition-delay: 0.2s;
        -webkit-transform: translateX(160px);
        -moz-transform: translateX(160px);
        -ms-transform: translateX(160px);
        -o-transform: translateX(160px);
        transform: translateX(160px);
    }
    .team-social-share .team-social-share-icon:nth-child(4) {
        z-index: 4;
        -webkit-transform: translateX(160px);
        -moz-transform: translateX(160px);
        -ms-transform: translateX(160px);
        -o-transform: translateX(160px);
        transform: translateX(160px);
    }
    .team-social-share:hover .team-social-share-icon:nth-child(4) {
        -webkit-transition-delay: 0.3s;
        transition-delay: 0.3s;
        -webkit-transform: translate(210px);
        -moz-transform: translate(210px);
        -ms-transform: translate(210px);
        -o-transform: translate(210px);
        transform: translate(210px);
    }
    .team-social-share .team-social-share-icon:nth-child(5) {
        z-index: 5;
        -webkit-transform: translate(210px);
        -moz-transform: translate(210px);
        -ms-transform: translate(210px);
        -o-transform: translate(210px);
        transform: translate(210px);
    }
    .team-social-share:hover .team-social-share-icon:nth-child(5) {
        -webkit-transition-delay: 0.4s;
        transition-delay: 0.4s;
        -webkit-transform: translate(260px);
        -moz-transform: translate(260px);
        -ms-transform: translate(260px);
        -o-transform: translate(260px);
        transform: translate(260px);
    }
    .team-social-share .team-share-icon-facebook span {
        background-color: #4267b2;
    }
    .team-social-share .team-share-icon-twitter span {
        background-color: #1da1f2;
    }
    .team-social-share .team-share-icon-linkedin span {
        background-color: #0e76a8;
    }
    .team-social-share .team-share-icon-pinterest span {
        background-color: #e60023;
    }
    .team-social-share .team-share-icon-reddit span {
        background-color: #ff4500;
    }
    .team-social-share .team-share-icon-telegram span {
        background-color: #0088cc;
    }
    .team-social-share .team-share-icon-whatsapp span {
        background-color: #25d366;
    }
    .team-social-share .team-share-icon-telegram span {
        background-color: #0088cc;
    }
    .team-social-share .team-share-icon-whatsapp span {
        background-color: #25d366;
    }
    @media only screen and (max-width: 1150px) {
        .site-team-section .expandable-image {
            display: inherit;
            height: 50rem;
            flex: 0 0 40%;
            width: auto !important;
            scroll-snap-align: start;
            scroll-snap-stop: always;
        }
        .site-team-section .column-row:last-child {
            scroll-behavior: smooth;
            overflow-x: auto;
            overflow-y: hidden;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
        }
        @media only screen and (max-width: 991px) {
            .site-team-section .column-6 p {
                padding: 0;
            }
            .expanded-image-content p {
                max-width: 30rem;
            }
            .site-team-section .expandable-image {
                flex: 0 0 50%;
            }
        }
        @media only screen and (max-width: 767px) {
            .site-team-section .expandable-image {
                flex: 0 0 80%;
            }
        }
        @media only screen and (max-width: 530px) {
            .site-team-section .expandable-image {
                flex: 0 0 100%;
            }
        }
    }
`