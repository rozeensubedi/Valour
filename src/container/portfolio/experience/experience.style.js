import styled from "styled-components"

const ExperienceStyle = styled.section`
  .resume-category ul {
    display: flex;
    gap: 3rem;
    row-gap: 2rem;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    font-weight: 500;
  }
  .resume-category li {
    border-radius: 2rem;
    text-align: center;
    background-color: var(--site-primary-color);
  }
  .selected-resume-category button {
    background-color: var(--site-secondary-color);
    outline: none;
    overflow: hidden;
  }
  .resume-category button,
  .selected-resume-category button {
    display: inline-block;
    transition: none;
    border-radius: 2rem;
  }
  .resume-category button,
  .resume-category button:focus {
    outline: none;
  }
  .resume-category li a {
    color: var(--site-alt-text-color);
  }
  .experience-content-list {
    border-left: 0.7rem solid #dfdfdf;
    padding-left: 4rem;
  }
  .experience-list-detail {
    background: linear-gradient(145deg, #dfdfdf, #fafafa);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 4rem;
    border-radius: 2rem;
    position: relative;
    margin-top: 5rem;
    transition: 0.6s;
  }
  .experience-list-detail:hover {
    background: linear-gradient(
      145deg,
      var(--site-primary-color),
      var(--site-secondary-color)
    );
    color: var(--site-alt-text-color);
  }
  .experience-list-detail:hover .site-title {
    color: var(--site-alt-text-color);
  }
  .experience-list-detail:hover:after {
    background-color: var(--site-primary-color);
  }
  .experience-list-detail: before {
    content: "";
    position: absolute;
    width: 4rem;
    height: 0.7rem;
    background-color: #dfdfdf;
    top: 6rem;
    left: -4rem;
  }
  .experience-list-detail: after {
    content: "";
    position: absolute;
    width: 2.3rem;
    height: 2.3rem;
    border-radius: 50%;
    border: 0.7rem solid #dfdfdf;
    background-color: var(--site-bg-color);
    top: 5.1rem;
    left: -5.5rem;
    transition: 0.2s;
  }
  .experience-title-date {
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 3rem;
  }
  .experience-title h4 {
    font-weight: 700;
    font-size: 2.5rem;
  }
  .experience-title span {
    display: block;
    margin-top: 1rem;
  }
  .experience-list-detail p {
    padding-top: 2rem;
    font-size: 1.8rem;
    border-top: 0.1rem solid rgba(128, 128, 128, 0.5);
    margin: 0rem;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .experience-date {
    background-color: var(--site-bg-color);
    padding: 0.5rem 1rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1),
      0 1px 2px -1px rgba(0, 0, 0, 0.1);
    color: var(--site-primary-color);
  }
  .skill-item {
    position: relative;
  }
  .skill-percentage-value {
    top: -23px;
    right: 8px;
    display: block;
    position: absolute;
  }
  .skill-percentage {
    border: 1px solid #0e0e0e;
    width: 100%;
    height: 1rem;
    border-radius: 1rem;
    position: relative;
  }
  .skill-percentage:after {
    content: "";
    position: absolute;
    top: -1px;
    left: -1px;
    width: var(--percentage-width, 0);
    background: linear-gradient(
      145deg,
      var(--site-primary-color) 0%,
      #997ad5 100%
    );
    height: 1rem;
    border-radius: 1rem;
    transition: width 0.5s ease-in-out;
  }

  @media only screen and (min-width: 992px) {
    .site-experience-section .column-6:first-child {
      padding-right: 4rem;
    }
    .site-experience-section .column-6:last-child {
      padding-left: 4rem;
    }
  }
`

export default ExperienceStyle
