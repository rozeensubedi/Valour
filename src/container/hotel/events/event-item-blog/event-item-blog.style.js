import styled from "styled-components"

const EventItemBlogStyle = styled.div`
  .event-item-blog{
    padding: 15px;
    line-height: 2.7rem;
    box-shadow: box-shadow: 0px 0px 30px 0px rgb(0 0 0 / 5%);
    background-color: #fff;
    width: 33.33%;
  }
.event-item-blog-content{
    padding: 40px;
}
    .event-item-date{
        font-size: 1.1rem;
        border-left-color: #c19b76;
        letter-spacing: 0.4rem;
        color: #5c5c5c;
        line-height: 1em;
        text-transform: uppercase;
        border-left-style: solid;
        border-width: 2px;
        padding-left: 15px;
        margin: 0px !important;
    }
.event-item-blog-title{
    color: #1c1c1c;
    letter-spacing: 0.1rem;
    line-height: 2.3rem;
    font-size: 2.3rem;
    font-weight: normal;
}
    .event-item-description{
    font-size: var(--site-title-medium);
    line-height: 2em;
    letter-spacing: 0.1reml
    font-weight: 300;
    color: #5c5c5c;
    }

    .button{
        background-color: #c19b76;
        font-size: var(--site-title-normal);
        font-weight: bold;
        letter-spacing: 0.2rem;
        padding: 1rem 2rem;
        line-height: 1em;
        color: #fff;
    }
`
export default EventItemBlogStyle
