import styled from "styled-components"

export const HeaderWrapper = styled.header`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    z-index: 999;

    .header-area .wrapper {
        display: flex;
        flex-wrap: nowrap;
        gap: 3rem;
        align-items: center;
        justify-content: space-between;
    }

    .header-top-area {
        border-bottom: 1px solid rgba(var(--site-alt-rgb-color), 0.1);
        padding-bottom: 1rem;
        padding-top: 1rem;
    }

    .top-area-left,
    .top-area-right {
        display: flex;
        gap: 1.5rem;
    }

    .call-for-help,
    .mail-to-us {
        display: flex;
        gap: 0.5rem;
        align-items: flex-start;
    }

    .header-navigation-area {
        border-bottom: 1px solid rgba(var(--site-alt-rgb-color), 0.1);
        padding-bottom: 2rem;
        padding-top: 2rem;
    }

    .drop-down {
        color: var(--site-text-color);
        position: absolute;
        top: calc(100% + 1.1rem);
        background-color: var(--site-bg-color);
        font-size: 1.4rem;
        font-weight: 500;
        padding: 1rem 0;
        width: 25rem;
        opacity: 0;
        z-index: 10;
        transition: opacity 0.15s linear, transform 0.15s linear, right 0s 0.15s;
        transform: translateY(0.6rem);
        box-shadow: 0 15px 45px 15px rgba(0, 0, 0, 0.07);
    }

    .navbar-list {
        position: relative;
    }

    .drop-down ul {
        display: flex;
        flex-direction: column;
        text-align: left;
        width: 100%;
    }

    .drop-down ul > li > a {
        display: block;
        min-width: 10rem;
    }

    .nav-item-a {
        display: flex;
        gap: 0.5rem;
        align-items: center;
    }

    .drop-down li {
        min-width: 100%;
        padding: 0.5rem 2rem;
    }

    .nav-item:hover .drop-down {
        opacity: 1;
    }

    .header-icon-wrapper {
        display: inline-block;
        width: 4rem;
        height: 4rem;
        line-height: 4.3rem;
        text-align: center;
        transition: all 0.5s ease;
    }

    .navbar-list-and-button {
        display: flex;
        gap: 2rem;
        align-items: baseline;
    }

    .navbar-list-and-button ul {
        display: flex;
        list-style-type: none;
        gap: 1rem;
        flex-wrap: wrap;
        margin-bottom: 0;
        margin-left: 0;
        padding-left: 0;
        align-items: center;
    }

    .navbar-list-and-button > button {
        background-color: #dd131a;
        color: var(--site-alt-text-color);
        font-size: var(--site-font-size-normal);
        font-weight: 600;
        width: 20rem;
        padding: 1.5rem 2rem;
        text-decoration: none;
        transition: all 0.5s ease;
    }

    .navbar-list-and-button > button:hover {
        background-color: var(--site-secondary-color);
    }

    .navbar-list-and-button > ul > li {
        padding-right: 2rem;
    }

    .navbar-list-and-button > ul > li > a {
        position: relative;
        font-size: var(--site-font-size-normal);
        font-weight: 500;
        color: var(--site-text-color);
        padding: 0;
    }

    .navbar-list-and-button .nav-item:hover {
        color: #dd131a !important;
    }

    .header-navigation-area .site-offcanvas svg {
        color: var(--site-text-color);
    }

    @media (max-width: 991px) {
        .header-top-area {
            display: none !important;
        }

        .site-offcanvas {
            display: flex;
        }

        .navbar-list-and-button {
            display: none !important;
        }
    }
`
