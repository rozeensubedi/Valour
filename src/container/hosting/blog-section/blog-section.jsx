import React from 'react'
import { BlogStyleWrapper } from './blog-section.style';
import BlogItem from './blog-item';

function BlogSection() {
  return (
    <BlogStyleWrapper>
        <div className='wrapper'>
        <h2>The News From Our Blog</h2>
        <p>Stay up to date with our most recent news and updates</p>
        <div className="blogs-wrapper">
            <div className="column-row">
               <BlogItem/>
               <BlogItem/>
               <BlogItem/>
            </div>
        </div>
    </div>
    </BlogStyleWrapper>
  )
}

export default BlogSection