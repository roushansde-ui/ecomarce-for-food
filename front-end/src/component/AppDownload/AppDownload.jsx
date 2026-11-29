import React, { useContext } from 'react'
import './AppDownload.css'
import { StoreContext } from '../../context/StoreContext'

const AppDownload = () => {
  const { assets } = useContext(StoreContext); // Pull assets from context
  return (
    <div className='app-download' id='app-download'>
        <p>For Better Experience Download <br/> Tomato App </p>
        <div className="app-download-platform">
            <img src={assets.play_store} alt="Play Store"/>
            <img src={assets.app_store} alt="App Store" />
        </div>
    </div>
  )
}
export default AppDownload