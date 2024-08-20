import styled from "styled-components"

const TeamSectionWrapper = styled.section`
  .team-section-content {
    position: relative;
    padding: 3rem 0;
    overflow: hidden;
    border-bottom: 0.1rem solid #eeeeee;
  }
  .column-row-collapse .column-3 {
    border-right: 0.1rem solid #eeeeee;
  }
  .team-section-content:after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: -1;
    transition: all 0.4s linear;
  }
  .team-section-image {
    text-align: center;
  }
  .team-section-image img {
    width: 10rem;
    height: 10rem;
    border-radius: 50%;
    object-fit: cover;
  }
  .team-name-info h3 {
    margin-bottom: 0.5rem;
  }
  .team-section-detail {
    padding: 2rem 2rem 0;
  }
  .team-name-info span {
    display: block;
    font-size: 1.8rem;
    font-weight: 500;
    color: #949494;
  }
  .team-section-content .team-section-detail {
    display: flex;
    gap: 2rem;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  .team-section-content p {
    margin-bottom: 0;
    position: absolute;
    text-align: center;
    transform: translateY(3rem);
    transition: 1000ms cubic-bezier(0.08, 0.28, 0.37, 0.99);
    opacity: 0;
    visibility: hidden;
  }
  .team-section-content:hover p {
    position: relative;
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }
  .column-row-collapse .column-3:hover {
    box-shadow: 0 5px 20px 5px rgba(119, 196, 212, 0.15);
  }
  @media only screen and (min-width: 1201px) {
    .column-row-collapse .column-3:nth-child(4n),
    .column-row-collapse .column-3:nth-child(n + 5) .team-section-content {
      border: none;
    }
  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .column-row-collapse .column-3:nth-child(3n),
    .column-row-collapse .column-3:nth-child(n + 7) .team-section-content {
      border: none;
    }
  }
  @media only screen and (min-width: 768px) and (max-width: 991px) {
    .column-row-collapse .column-3:nth-child(2n),
    .column-row-collapse .column-3:nth-child(n + 7) .team-section-content {
      border: none;
    }
  }
  @media only screen and (max-width: 767px) {
    .column-row-collapse .column-3:nth-child(n),
    .column-row-collapse .column-3:nth-child(n + 8) .team-section-content {
      border: none;
    }
  }
`

export default TeamSectionWrapper
