import styled from "styled-components"


const PartnerStyle = styled.div`
  .site-section.site-partner-section {
    padding-top: 5rem;
    padding-bottom: 5rem;
  }
  .partner-content-image {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 3rem 2rem;
  }
  .site-partner-section .column-3 {
    border-right: 0.1rem solid #eee;
    border-bottom: 0.1rem solid #eee;
  }
  .site-partner-section .column-3:hover {
    box-shadow: 0 5px 20px 5px rgba(119, 196, 212, 0.15);
    border-color: transparent;
  }
  .site-partner-section .column-3:nth-of-type(4n + 0) {
    border-right: none;
  }
  .site-partner-section .column-3:nth-of-type(n + 5) {
    border-bottom: none;
  }
  @media only screen and (max-width: 767px) {
    .site-partner-section .column-3:nth-child(even) {
      border-right: none;
    }
    .site-partner-section .column-3:nth-of-type(5),
    .site-partner-section .column-3:nth-of-type(6) {
      border-bottom: 0.1rem solid #eee;
    }
  }
`
export default PartnerStyle