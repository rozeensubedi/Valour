import styled from "styled-components"

const RegisterNewDomainWrapper = styled.div`
  .site-section.site-domain-section {
    padding-top: 5rem;
  }
  .domain-section-content h3 {
    border-bottom: 0.1rem solid rgb(237 237 237);
    color: #808080;
    font-size: 2.3rem;
    font-weight: 300;
    padding-bottom: 2rem;
    line-height: normal;
  }
  .domain-section-content h3 > span {
    color: #121212;
    font-weight: 600;
  }
  .domain-list {
    margin: 0 0 2rem 0;
    padding: 0;
  }
  .domain-list li {
    border-bottom: 0.1rem solid rgb(237 237 237);
    padding: 2rem 0;
    width: 100%;
    display: flex;
    justify-content: space-between;
  }
  .domain-list span {
    font-size: var(--site-font-size-small);
    font-weight: 500;
    line-height: 3.2rem;
  }
  .domain-list a {
    display: inline-block;
    padding: 1.2rem 2rem;
    line-height: 16px;
    color: var(--site-alt-text-color);
    background-color: var(--site-primary-color);
    cursor: pointer;
    zoom: 1;
    border-radius: 0.3rem;
    -webkit-border-radius: 0.3rem;
    transition: all 300ms linear;
  }
  .domain-list a:hover {
    background-color: var(--site-secondary-color);
  }

  @media only screen and (min-width: 992px) {
    .site-domain-section .section-header {
      padding: 0 20rem;
    }
    .site-domain-section .column-6:first-child .domain-section-content {
      padding-right: 3rem;
    }
    .site-domain-section .column-6:last-child .domain-section-content {
      padding-left: 3rem;
    }
  }
`

export default RegisterNewDomainWrapper
