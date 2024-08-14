import {createGlobalStyle} from "styled-components"

const HostingStyle = createGlobalStyle`
    :root {
        --site-bg-color: #fff;
        --site-seconadary-bg-color: #000;
        --site-text-color: #212529;
        --site-alt-text-color: #fff;
        --site-link-color: #020617;
        --site-border-color: #020617;
        --site-primary-color: #6639f3;
        --site-secondary-color: #8d63f6;
        --swiper-site-color: var(--site-primary-color) !important;
        --swiper-navigation-sides-offset: 30px;
        --preloader-throbber-bg: var(--site-text-color);
        --site-rgb-color: 0, 0, 0;
        --site-alt-rgb-color: 255, 255, 255;
        --site-font-size-normal: 1.6rem;
        --site-font-size-small: 2rem;
        --site-font-size-medium: 2.5rem;
        --site-font-size-big: 5rem;
        --site-font-size-large: 7rem;
        --swiper-navigation-size: 1rem !important;
        --site-font-family-general: "Roboto", sans-serif;
        --site-font-family-heading: "Poppins", sans-serif;
        --site-line-height-normal: 1.6;
    }

    .section-header {
        max-width: 72rem;
        margin-bottom: 6rem;
    }

    .section-header-center {
        text-align: center;
        margin-left: auto;
        margin-right: auto;
    }
       
`
export default HostingStyle
