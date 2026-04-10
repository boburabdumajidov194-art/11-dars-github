import './Navbar.css'

import logo from '../assets/logo.svg'

function Navbar() {
    return (
        <div>
            <div className='box'>

            <img src={logo} alt="" />
            <div className='text'>

            <p>About</p>
            <p>IT services</p>
            <p>Portfolio</p>
            <button>Contact us</button>
            </div>
            </div>
        </div>
    )
}
export default Navbar