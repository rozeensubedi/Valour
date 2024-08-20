import styled from "styled-components"

const ClientSectionStyle = styled.div`
    .featured-right-content {
        position: relative;
        width: 100%;
    }

    .featured-right-content .client-section-image {
        height: 65rem;
        position: relative;
    }

    .client-section-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .featured-button-area {
        position: relative;
        text-align: center;
        margin-top: -7rem;
    }

    .featured-button {
        display: inline-block;
        padding: 1rem 1rem 0px 1rem;
        background: var(--site-tertiary-bg-color);
    }

    .client-info {
        position: absolute;
        top: 0;
        left: 0;
        padding: 5rem 4rem;
        color: var(--site-alt-text-color);
    }

    @media only screen and (min-width: 1200px) {
        .featured-right-content .client-section-image {
            position: relative;
        }
    }
`

export default ClientSectionStyle
