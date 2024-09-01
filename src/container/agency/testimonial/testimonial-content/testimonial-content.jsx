import React from "react"

import Slider from "react-slick"
import TestimonialContentStyle from "./testimonial-content.style"
import TestimonialItem from "../testimonial-item/testimonial-item"

function TestimonialContent({testimonialsList, testimonialSettings}) {

    return (
        <TestimonialContentStyle>
            <div className="testimonial-content-area">
                <header className="section-header">
                    <span className="sub-title">Our clients</span>
                    <h2 className="site-title site-title-mebium mb-30">What Client's Say?</h2>
                </header>
                <Slider {...testimonialSettings}>
                    {testimonialsList && testimonialsList.map(item => {
                        return (
                            <TestimonialItem
                                key={`testimonials${item.id}`}
                                id={item.id}
                                content={item.content}
                                image={item.img}
                                alt={item.alt}
                                name={item.name}
                                designation={item.designation}
                            />

                        )
                    })}
                </Slider>
                <div className="slider"></div>
            </div>
        </TestimonialContentStyle>
    )
}

export default TestimonialContent
