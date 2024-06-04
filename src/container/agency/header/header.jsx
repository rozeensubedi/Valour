import React from "react"
import { HeaderWrapper } from "./header.style"
import { IoMdCall } from "react-icons/io"
import { SiMinutemailer } from "react-icons/si"
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"
import { GrGooglePlus } from "react-icons/gr"

function Header(props) {
  return (
    <HeaderWrapper>
      <div id="header-wrapper">
        <div className="wrapper-fluid">
          <div className="top-header-area">
            <div className="top-header-area-section-one">
              <div className="call-for-help">
                <IoMdCall size={25} color="#dd131a" />
                Call for help: (+09)555 234-8765
              </div>
              <div className="mail-to-us">
                <SiMinutemailer size={25} color="#dd131a" />
                Mail to us: contact@klane.com
              </div>
            </div>
            <div className="top-header-area-section-two">
              <span className="header-icon-wrapper">
                <FaFacebookF />
              </span>
              <span className="header-icon-wrapper">
                <FaTwitter />
              </span>
              <span className="header-icon-wrapper">
                <GrGooglePlus />
              </span>
              <span className="header-icon-wrapper">
                <FaLinkedinIn />
              </span>
            </div>
          </div>
          <nav id="navbar">
            <a href="#" className="navbar-brand">
              <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAAAaCAYAAABIIVmfAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAVPSURBVHgB7VpdUttWFD5XltOkplO9dAboQ8QKat46ASb2CmpWgFkBsALMCiArMF0BsAKcCWH6FncFcR+omelD1SkunljW7XeuLbCkK1kiiHhafzPm58r36Pj83e8cWdATYGFp45BIlifXBIk3f3ffndL/HKZlVyz3k7sbufCPeeQ4LUe36fnij7ZpmHWtQO0+GF9QZXLFE8OfaQ4y+/2+BWPuhy/0X3xqkkMRB1hWxRoYg3P8aWvkHcQ5bQ49DMqIwdeDQ5QPO7wuSRzf/H7RoDkywczy5tLS+o4gqofXpZSd4q25R3NkRmoHcN0XBjUQ6mE4Qzms9pz389LzAKQuQQWjcA7jW+F16Xl7/etfOjTHg5AqAxaW1/mQtjWXDnrXl8eUI9Sh/3xYE4J+gLttXsIL2SY6qH1nN9cXrTRySosb9cn/BcmOv3dhcb1CQvx0L1+0s8iehJJl0GucibaQSh7frY3S/VZHu8WYUn4MX3ClZ/e7l799s7RRk0KeaO7VxqG7SmmUWlo/D9NQKbzt3lWy85TjBe3qMu9ODgw59IbVaVkIWYHiCSLRGXiDqinMZli3CSWPbrrvUp1tyo5Jssa6Ck9sTzrWmCbUE95hRBAOXddzNylHlJbXmvjVSDI+gxkZAuhD6btXZcoAGMNSZTXBYCTkbmlpbXearNL3r8pmwfyQKGusKyx+Xlpc2/LXEh0ABfd1lJMMuZln3efIx33r4XV2PL80WywqihPKBkv72UIQQuwnXecgRaacTAuUgExDHKl9lOAAkwq7OiMQ1/2ryzblCERnPbIm5V6v+36FX8i+FYRTgHWxMVX9zQaH5aIcrpJHVfyt686tpOyKCVIll2Wql6RWWGbBKCrHxh/CBowQpZxsiFzp5iiiRvXSX0MUOjD8kf8/Zx9KwxnWtwKbDVUCWpQScuBVe38EgqmF0vc6YtBnxA6IBJ0a4wzcWthOCJDVUIVoQd+P0Nf2F0ACaiAYe/EOiEkpTkkY6TSvEjSWuzLtfdCjQ5+JoUl/RhYlvYV1bEoBt++W4XQrtL+tsw3Kzhmu7UwsWe5zt5ypE/Y3qtOekFpPgDsaakgb1O7l/RWZ6dDNBYb20HXClFdBypeRpYJnP8QBnD8Vpqd5jpN9WucKtyLubitploBybCMTg4uwjRCykma/kIZtTLlBRx1QIjoVRW/Q5OikHJCW1v0XkOSA0YwHjEd68kBz3XJfDBMp2oOho3VgEkKKTWZAigVJekOzCcenyyleTnwJ8uiO6zMDATdnxhGsu2hUQP0e1LLHQXXe5LfwI7Cy0CFw5kCfWRj+MTMKMDGcU6e97sU2pURsBrjCC44nPNK25NKQTXpEoLRFDlfU2Zl8eoaMjFBTppd+k6VDuKdIPQ1VUS6iaa8aoOX1BuUJyYO4e/DZgyzZoi8MtommM+cnjCc6J6jnKc+M8/FwUyETCzKLZgONx5amR9jBDY8fozeQ4PeYIgYXBdVKyxtNZCE4umcNxGBHO0bIMA54LBhk7CEYwmOQMg84MYQ8he6/Mn0GM6op/UYfrYHG7C8u7ZkeSTqdlhN3II97g89GsVg41c17kNp19AJNlKPDuBkOnPctPTEUFRcxhACBg5/7rLsuaPlH5mfCaiQgNe0+KGOayeE0sJN52KejvgFodEDmfJHm7Obqgj/3QeoN0L14W1Sj/MwOGAvQ3ozHFI/RGzD1dYfuqtbR40GX+ZUZdZKgcl69yTTwFxKYHscM9EbA58ETxO2b7kXV//aIoBmH6ojJtNUTJgzozL7ZnvWvvnAQ8JwHAWl5KD0GAqVwW2jp9P4XmiCEyZw+6WMAAAAASUVORK5CYII=" />
            </a>
            <div className="navbar-list-and-button">
              <ul>
                <li>
                  <a className="nav-item" href="#">
                    Home
                  </a>
                </li>
                <li>
                  <a className="nav-item" href="#">
                    Movement
                  </a>
                </li>
                <li>
                  <a className="nav-item" href="#">
                    About
                  </a>
                </li>
                <li>
                  <a className="nav-item" href="#">
                    Projects
                  </a>
                </li>
                <li>
                  <a className="nav-item" href="#">
                    Volunteer
                  </a>
                </li>
                <li>
                  <a className="nav-item" href="#">
                    Testimonials
                  </a>
                </li>
                <li>
                  <a className="nav-item" href="#">
                    News
                  </a>
                </li>
              </ul>
              <button>Contact Us</button>
            </div>
          </nav>
        </div>
      </div>
    </HeaderWrapper>
  )
}

export default Header
