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
        content: "";
        position: absolute;
        width: 100%;
        height: 100%;
        bottom: 0;
        right: 0;
        pointer-events: none;
        background: -webkit-gradient(
                linear,
                left top,
                left bottom,
                color-stop(60%, rgba(1, 20, 37, 0.9490196078)),
                to(rgba(1, 20, 37, 0.6117647059))
        );
        background: linear-gradient(
                rgba(1, 20, 37, 0.9490196078) 60%,
                rgba(1, 20, 37, 0.6117647059) 100%
        );
        opacity: 0.8;
        z-index: 1;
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
