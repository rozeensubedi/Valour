import styled from "styled-components"

const HostingServicesStyle = styled.section`
  .site-section {
    background-color: rgb(241, 245, 249);
    padding-top: 10rem;
    padding-bottom: 10rem;
  }
  
  .column-4:last-child .service-content-image img {
    object-fit: cover;
    border-radius: 50%;
  }
  
  @media only screen and (max-width: 500px) {
    .service-content-details {
      flex-direction: column;
      text-align: center;
    }
    .column-4:last-child .service-content-image img{
      width: 10rem;
      height: 10rem;
    } 
    
  }
`

export default HostingServicesStyle
