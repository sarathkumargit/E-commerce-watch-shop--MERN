import React from 'react'
import { bannerHomeStyles } from '../assets/dummyStyles'
import Navbar from './Navbar'

const BannerHome = () => {
  return (
    <div className={bannerHomeStyles}>
        <div className={bannerHomeStyles.navbarWrapper}>
            <Navbar />
            </div>
     
    </div>
  )
}

export default BannerHome
