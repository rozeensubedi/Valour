import styled from "styled-components"

const HostingServicesStyle = styled.section`
    background: linear-gradient(180deg, rgba(255, 255, 255, .9) 12.5%, rgba(228, 247, 236, .9) 50%, rgba(255, 255, 255, .9) 92.5%);


    @media only screen and (max-width: 500px) {
        .service-content-details {
            flex-direction: column;
            text-align: center;
        }
    }
`

export default HostingServicesStyle
