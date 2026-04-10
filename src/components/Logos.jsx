import './Logos.css'

import logos from '../assets/logos.svg'

function Logos (){
    return(
    
        <div>

        <div className='logosBg'>
<img className='logos' src={logos} alt="" />
        </div>
        </div>
    )
}
export default Logos