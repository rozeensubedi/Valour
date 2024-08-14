import styled from "styled-components";

const BlogItemStyle = styled.div`
    .blog-item-wrapper {
        background-color: var(--site-bg-color);
        margin-top: 3rem;
        padding: 3rem;
        border-radius: 0.8rem;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 8px 60px 0 rgba(103, 151, 255, 0.11),
        0 12px 90px 0 rgba(103, 151, 255, 0.11);
    }

    .blog-thumbnail {
        widht: 100%;
        height: auto;
        opacity: 1;
        border-radius: 0.8rem 0.8rem 0 0;
        margin: -3.2rem -3.2rem 2.8rem;
        overflow: hidden;
        visibility: visible;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .blog-meta {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        justify-content: flex-start;
    }

    .blog-meta a {
        color: #6d7c90;
    }

    .view-post {
        width: 100%;
        margin-bottom: 0;
        background-color: #f2f4f5;
        color: var(--site-primary-color);
        margin-top: 1.5rem;
        text-decoration: none;
        border-radius: 10rem;
        border: none;
        font-size: 1.2rem;
        font-weight: 900;
        line-height: 2.8rem;
        padding: 0.8rem 2rem;
        text-transform: uppercase;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        display: block;
        text-align: center;
        cursor: pointer;
    }

    .view-post:hover {
        background-color: #eceef1;
        box-shadow: none;
        transform: translateY(-1px);
        color: #3776ff;
    }
`;
export default BlogItemStyle;