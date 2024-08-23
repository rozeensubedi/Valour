import styled from "styled-components"
const CaseStudyStyle = styled.section`
    .case-study-showcase,
    .case-study-content {
        height: 100%;
        width: 100%;
        border-radius: 1.5rem;
        overflow: hidden;
    }
    .case-study-showcase img {
        height: 55rem;
        max-width: 100%;
        width: 100%;
        object-fit: cover;
    }
    .case-study-content {
        background: var(--site-seconadary-bg-color);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 4.5rem;
        position: relative;
        z-index: 1;
    }
    .case-study-content:before,
    .case-study-content:after {
        content: "";
        border-radius: 1000px;
        height: 500px;
        position: absolute;
        bottom: auto;
        width: 500px;
        opacity: 0.2;
        filter: blur(100px);
        z-index: -1;
    }
    .case-study-content:before {
        background-image: linear-gradient(45deg, var(--site-color-accent-1), var(--site-color-accent-2));
        left: -250px;
        top: 250px;
        right: auto;
    }
    .case-study-content:after {
        background-image: linear-gradient(45deg, var(--site-color-accent-3), var(--site-color-accent-4));
        left: auto;
        top: -250px;
        right: -250px;
    }
`
export default CaseStudyStyle
