import styled from "styled-components"
import bgImage from "../../../common/assets/images/agency/pattern/bg-highlights-1.webp"
export const FeaturedStyle = styled.section`
    .site-featured-section {
        --line-offset: 0.2rem;
        --line-thickness: 0.2rem;
        --line-color: var(--site-border-color);
    }

    .featured-left-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        justify-content: center;
        overflow: hidden;
    }

    .featured-left-content .featured-content-info {
        position: relative;
        padding: 3rem;
    }

    .featured-left-content .featured-content-info:hover,
    .featured-left-content .featured-content-info:focus {
        background: var(--site-seconadary-bg-color) url(${bgImage}) no-repeat;
        background-position: top center;
        background-size: cover;
    }

    .featured-left-content .featured-content-info::before,
    .featured-left-content .featured-content-info::after {
        content: '';
        position: absolute;
        background-color: var(--line-color);
        z-index: 1;
    }

    .featured-left-content .featured-content-info::after {
        inline-size: 100vw;
        block-size: var(--line-thickness);
        inset-inline-start: 0;
        inset-block-start: calc(var(--line-offset) * -1);
    }

    .featured-left-content .featured-content-info::before {
        inline-size: var(--line-thickness);
        block-size: 100vh;
        inset-block-start: 0;
        inset-inline-start: calc(var(--line-offset) * -1);
    }
`

