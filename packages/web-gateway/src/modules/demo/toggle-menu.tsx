
import classNames from 'classnames'
import { useState } from 'react'
import { Colors } from 'web-assets'
import { IconBase } from 'web-components'
import './toggle-menu.css'
export const ToggleMenu = () => {
    const [show, setShow] = useState(false)
    return <div className=' text-white'>
        {/* <div className="header"></div> */}
        <button onClick={() => setShow(!show)} className=' z-50'><IconBase icon="more-outline" color={Colors.white} /> </button>
        <input type="checkbox" className="openSidebarMenu hidden" id="openSidebarMenu" />
        <label htmlFor="openSidebarMenu" className="sidebarIconToggle">
            <div className="spinner diagonal part-1"></div>
            <div className="spinner horizontal"></div>
            <div className="spinner diagonal part-2"></div>
        </label>
        <div id="sidebarMenu"
            className={classNames('transition-transform  z-10 h-full fixed left-0 w-[360px] mt-[60px] translate-x-[-360px]  duration-[500ms] ease-in-out bg-gradient-to-l from-green-400 to-orange-400',
                { "translate-x-0": show })} >
            <ul className="sidebarMenuInner">
                <li>Jelena Jovanovic <span>Web Developer</span></li>
                <li><a href="https://vanila.io" target="_blank">Company</a></li>
                <li><a href="https://instagram.com/plavookac" target="_blank">Instagram</a></li>
                <li><a href="https://twitter.com/plavookac" target="_blank">Twitter</a></li>
                <li><a href="https://www.youtube.com/channel/UCDfZM0IK6RBgud8HYGFXAJg" target="_blank">YouTube</a></li>
                <li><a href="https://www.linkedin.com/in/plavookac/" target="_blank">Linkedin</a></li>
            </ul>
            <div className="mainInner">
                <div>PURE CSS SIDEBAR TOGGLE MENU</div>
            </div>
            <div className="mainInner">
                <div>PURE CSS SIDEBAR TOGGLE MENU</div>
            </div>
        </div>

        <div id='center' className=" m-0 block h-full mt-[60px] center text-white">
            <div className="mainInner">
                <div>PURE CSS SIDEBAR TOGGLE MENU</div>
            </div>
            <div className="mainInner">
                <div>PURE CSS SIDEBAR TOGGLE MENU</div>
            </div>
            <div className="mainInner">
                <div>PURE CSS SIDEBAR TOGGLE MENU</div>
            </div>
        </div>
    </div>
}