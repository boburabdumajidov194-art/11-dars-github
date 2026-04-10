import img from '../assets/img.svg'
import './Company.css'

function Company (){
    return(
        <div>
            <div className='ota1'>

<h1>About <br />Company</h1>
<div className='ota2'>
    <h5>Lorem ipsum dolor sit amet consectetur. Vestibulum nascetur vitae sapien</h5>
    <p>Mattis ornare tincidunt tempus mattis mi vel auctor ipsum venenatis. Tellus nunc <br /> scelerisque dictum sagittis euismod urna egestas quam. In ornare nisl leo odio magna.</p>
<img className='compImg' src={img} alt="" />
</div>
            </div>
            <br />
            <br />
        </div>
    )
}
export default Company