import styled from "styled-components";

const FeaturedItemStyle = styled.div`
    .featured-icons img {
        width: 9rem;
        height: 9rem;
        padding: 1.4rem;
        object-fit: cover;
    }

    .featured-icons {
        position: relative;
        display: inline-block;
    }

    .featured-icons:before {
        content: "";
        width: 100%;
        height: 100%;
        background: var(--site-primary-color);
        position: absolute;
        top: 0;
        left: 0;
        border-radius: 50%;
        z-index: -1;
        transition: 400ms ease-in-out;
    }

    .featured-icons:after {
        content: "";
        width: 100%;
        height: 100%;
        background: #ffdfd3;
        position: absolute;
        top: 0.5rem;
        left: 0.5rem;
        border-radius: 50%;
        z-index: -2;
        transition: 400ms ease-in-out;
    }
`;

export default FeaturedItemStyle