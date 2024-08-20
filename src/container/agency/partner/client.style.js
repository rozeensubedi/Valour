import styled from "styled-components"

export const ClientWrapper = styled.section`
    .column-row-small .column-3:nth-child(odd) img {
        background: #4fa1e4;
    }

    .column-row-small .column-3:nth-child(even) img,
    .column-row-small .column-3:nth-child(5) img,
    .column-row-small .column-3:nth-child(7) img {
        background: var(--site-primary-color);
    }

    .column-row-small .column-3:nth-child(6) img,
    .column-row-small .column-3:nth-child(8) img {
        background: var(--site-secondary-color);
    }

    @media only screen and (max-width: 767px) {
        .column-row-small .column-3:nth-child(2) img,
        .column-row-small .column-3:nth-child(3) img,
        .column-row-small .column-3:nth-child(6) img {
            background: #658cec;
        }

        .column-row-small .column-3:nth-child(1) img,
        .column-row-small .column-3:nth-child(4) img,
        .column-row-small .column-3:nth-child(5) img {
            background: #4fa1e4;
        }
    }
`
