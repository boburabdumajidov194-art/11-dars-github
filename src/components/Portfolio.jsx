import './Portfolio.css'

import portfolio from '../assets/Portfolio.svg'
function Portfolio (){
    return(
        <div className='port'>
            <br />
            <br /><br /><br /><br />
            <div>

<h1>Portfolio</h1>
<p>Lorem ipsum dolor sit amet consectetur. Nunc viverra <br /> faucibus praesent elementum commodo.</p>
<button>More Portfolio</button>
            </div>
<img src={portfolio} alt="" />
        </div>
    )
}
export default Portfolio