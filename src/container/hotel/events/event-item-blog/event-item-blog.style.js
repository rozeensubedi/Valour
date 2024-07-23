import styled from "styled-components"

const EventItemBlogStyle = styled.div`
  .event-blog-content {
    box-shadow: 0px 0px 30px 0px rgb(0 0 0 / 20%);
    background-color: var(--site-bg-color);
  }
  .event-blog-image img {
    width: 100%;
    height: 28rem;
    object-fit: cover;
  }
  .event-blog-details {
    padding: 4rem;
  }
  .event-item-date {
    display: block;
    font-size: 1.1rem;
    letter-spacing: 0.4rem;
    line-height: 1em;
    border-left: 0.2rem solid var(--site-primary-color);
    text-transform: uppercase;
    padding-left: 1.5rem;
    margin-bottom: 1rem;
  }
  .even-button {
    display: inline-block;
    background-color: var(--site-primary-color);
    font-size: 1.4rem;
    font-weight: 300;
    letter-spacing: 0.1rem;
    padding: 1rem 2rem;
    text-transform: uppercase;
    color: #fff;
  }
`
export default EventItemBlogStyle
