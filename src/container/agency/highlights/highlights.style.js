import styled from "styled-components"

export const HighlightsWrapper = styled.div`

    .site-gradient-circle {
        position: fixed;
        left: -250px;
        top: 250px;
        right: auto;
        bottom: auto;
        z-index: -1;
        width: 500px;
        height: 500px;
        border-radius: 1000px;
        background-image: linear-gradient(45deg, var(--site-color-accent-1), var(--site-color-accent-2));
        opacity: 0.25;
        -webkit-filter: blur(100px);
        filter: blur(100px);
    }

    .site-gradient-circle.gradient-circle-alt {
        left: auto;
        top: -250px;
        right: -250px;
        bottom: auto;
        background-image: linear-gradient(45deg, var(--site-color-accent-3), var(--site-color-accent-4));
    }
`
