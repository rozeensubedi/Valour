import styled from "styled-components"

export const ServiceStyle = styled.div`
    .site-service-section{
        position: relative;
        z-index: 1;
    }
    .site-service-content {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(36rem, 1fr));
        gap: 3rem;
        justify-content: center;
        overflow: hidden;
    }
    
`
