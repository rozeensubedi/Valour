import styled from "styled-components"

const LetsWorkTogetherStyle = styled.section`
    .lets-go-together-container {
        background: var(--site-seconadary-bg-color);
        padding: 15rem 5rem;
        text-align: center;
        border-radius: 1.5rem;
        position: relative;
        z-index: 1;
    }
    .lets-go-together-container::before {
        position: absolute;
        left: -250px;
        top: 250px;
        right: auto;
        bottom: auto;
        z-index: -1;
        width: 500px;
        height: 500px;
        border-radius: 1000px;
        background-image: linear-gradient(45deg, var(--color-primary), var(--color-light-green));
        opacity: 0.2;
        filter: blur(100px);
        content: "";
    }
    .lets-go-together-container::after {
        position: absolute;
        z-index: -1;
        width: 500px;
        height: 500px;
        border-radius: 1000px;
        opacity: 0.2;
        filter: blur(100px);
        content: "";
        left: auto;
        top: -250px;
        right: -250px;
        bottom: auto;
        background-image: linear-gradient(45deg, var(--color-secondary), var(--color-tertiary));
    }

    .lets-go-together-container .content {
        width: 50%;
        margin: auto;
        color: #fff;
    }

    .site-title {
        font-weight: 400;
    }

    .content p {
        color: var(--site-text-color);
        font-weight: 400;
        font-size: var(--site-font-size-small);
    }
`
export default LetsWorkTogetherStyle
