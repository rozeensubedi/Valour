import styled from "styled-components"

const BannerItemStyle = styled.div`
    .banner-section-content .banner-content-image,
    .banner-section-content .banner-content-image img {
        position: absolute;
        inset: 0;
        height: 100%;
        width: 100%;
    }

    .banner-section-content .banner-content-image img {
        object-fit: cover;
    }

    .banner-content-image:before {
        bottom: 0;
        right: 0;
        z-index: 1;
        content: "";
        background: rgba(0, 0, 0, 0.5);
        background: -webkit-linear-gradient(359.7deg, #000000 0, rgba(19, 18, 18, 0) 45%), -webkit-linear-gradient(183.46deg, #000000 15%, rgba(19, 18, 18, 0) 98.41%);
        background: -o-linear-gradient(359.7deg, #000000 0, rgba(19, 18, 18, 0) 45%), -o-linear-gradient(183.46deg, #000000 15%, rgba(19, 18, 18, 0) 98.41%);
        background: linear-gradient(90.3deg, #000000 0, rgba(19, 18, 18, 0) 45%), linear-gradient(266.54deg, #000000 15%, rgba(19, 18, 18, 0) 98.41%);
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        top: 0;
    }

    .banner-content-detail {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 100%;
        color: var(--site-alt-text-color);
        z-index: 12;
    }

    .banner-content-detail span {
        color: var(--site-secondary-color);
    }

    .banner-content-detail .sub-title {
        position: relative;
        display: inline-block;
        padding-left: 6rem;
        color: var(--site-alt-text-color);
    }
`
export default BannerItemStyle
