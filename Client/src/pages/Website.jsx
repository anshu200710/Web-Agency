import React, { useEffect } from 'react'
import WebsiteHero from '../components/website-components/WebsiteHero'
import WebsitePricing from '../components/website-components/WebsitePricing'
import Websiteprojects from '../components/website-components/WebsiteProjects';


const Website = () => {

  // Scroll to top when the page is loaded or route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); 


  return (
    <div className='mt-0'>
      <WebsiteHero/>
      <WebsitePricing/>
      <Websiteprojects/>
    </div>
  )
}

export default Website
