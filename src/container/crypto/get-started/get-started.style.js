import styled from "styled-components"

const GetStartedStyling = styled.section`
  .started-detail-one,
  .started-content-info {
    background: transparent;
    padding: 4rem 2rem;
    border-radius: 2rem;
    border: 0.1rem solid #262933;
  }
  .started-content-info {
    border: 0.1rem solid #262933;
    background-color: rgba(242, 242, 254, 0.1);
    border-radius: 2rem;
    padding: 0;
    overflow: hidden;
  }
  .started-content-info img {
    width: 100%;
    height: 16rem;
    object-fit: cover;
  }

  .started-content-detail {
    min-height: 20rem;
    padding: 2rem 1.8rem;
  }
  .started-content-detail h3 {
    font-weight: 600;
  }
  .started-section-content .column-3 {
    align-self: center;
  }
  .started-section-content p {
    font-size: 1.8rem;
    margin-bottom: 0;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .link-wrapper {
    text-align: center;
  }
  .started-icon {
    height: 10rem;
    width: 10rem;
    border: 0.1rem solid #262933;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
    border-radius: 9rem;
  }
  .started-section-content a {
    margin-top: 2rem;
  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .started-section-content .column-row {
      justify-content: center;
    }
  }
  @media only screen and (max-width: 767px) {
    .started-content-info img {
      height: 23rem;
    }
    .started-content-detail {
      padding: 3.5rem;
    }
  }
`
export default GetStartedStyling
