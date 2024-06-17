import styled from "styled-components"

export const BlogStyleWrapper = styled.section`

padding-top: 80px;
text-align: center;
.blog-item-wrapper{
       background-color: #fff;
    box-shadow: 0 8px 60px 0 rgba(103, 151, 255, .11), 0 12px 90px 0 rgba(103, 151, 255, .11);
    margin-top: 24px;
    padding: 32px;
    transition: all .3s cubic-bezier(.4,0,.2,1);
    border-radius: 8px;
}
    .blog-item{
    text-align: left;
    color: #375174;
    display: block;
    }
    .blog-thumbnail{
        border-radius: 8px 8px 0 0;
    margin: -32px -32px 28px;
    max-width: none !important;
    overflow: hidden;
    }
    .blog-thumbnail{
    max-width: 100%:
    widht: 100%:
    border-radius: 8px 8px 0 0;
    height: auto;
        opacity: 1;
    transition: all .3s cubic-bezier(.4,0,.2,1);
    visibility: visible;
    }
    h3{
        color: #20292f;
        font-size: 1.1em;
        line-height: 1.4em;
        margin: .2em 0 .4em;
    font-weight: 700;
    
    }
    .blog-meta{
    font-size: .9em;
    color: #375174;
    margin-bottom: 1em;
    vertical-align: center;
    }

    .blog-meta span{
        font-size: 17px;
        margin: 0 3px;
    }
    .blog-meta a{
    color: #6d7c90;
    font-weight: 600;
    margin: 0 3px;
    }
    
    .view-post{
    width:100%;
    margin-bottom: 0;
    background-color: #f2f4f5;
    color: var(--site-primary-color);
    margin-top: 1.5em;text-decoration: none;
    border-radius: 100px;
    border:none;
    font-size: 12px;
    font-weight: 900;
    line-height: 28px;
    padding: 8px 20px;
    text-transform: uppercase;
        transition: all .3s cubic-bezier(.4,0,.2,1);
        display: block;
        text-align: center;
        cursor: pointer;
        
    }
        .view-post:hover{
        background-color: #eceef1;
        box-shadow: none;
        transform: translateY(-1px);
        color: #3776ff;

        }
`
