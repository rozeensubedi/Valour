import styled from "styled-components"

export const ClientWrapper = styled.section`
    .site-partner-logos {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
        gap: 0.2rem;
        justify-content: center;
        overflow: hidden;
    }

    .site-partner-logos .partner-logo {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 18rem;
        padding: 2rem;
    }

    .site-partner-logos .partner-logo:nth-child(odd) {
        background: #4fa1e4;
    }

    .site-partner-logos .partner-logo:nth-child(even),
    .site-partner-logos .partner-logo:nth-child(5),
    .site-partner-logos .partner-logo:nth-child(7) {
        background: var(--site-primary-color);
    }

    .site-partner-logos .partner-logo:nth-child(6),
    .site-partner-logos .partner-logo:nth-child(8) {
        background: var(--site-secondary-color);
    }

    @media only screen and (max-width: 767px) {
        .site-partner-logos .partner-logo:nth-child(2),
        .site-partner-logos .partner-logo:nth-child(3),
        .site-partner-logos .partner-logo:nth-child(6) {
            background: #658cec;
        }

        .site-partner-logos .partner-logo:nth-child(1),
        .site-partner-logos .partner-logo:nth-child(4),
        .site-partner-logos .partner-logo:nth-child(5) {
            background: #4fa1e4;
        }
    }
`
