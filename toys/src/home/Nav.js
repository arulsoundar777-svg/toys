import React from 'react'
import './Nav.css';
import kiddylogo from '../Images/icons/kiddylogo.jpg'
import jeep1 from '../Images/jeep/jeep1.jpg'
import toy1 from '../Images/remotecar/toy1.jpg'
import tans4 from '../Images/transformer/tans4.jpg'
import heart from '../Images/icons/heart.png'
import cart from '../Images/icons/cart.png'
import kiddy from '../Images/icons/kiddy.svg'
import { Link } from 'react-router-dom';
import webhome from '../Images/icons/webhome.jpg'
import webhome2 from '../Images/icons/webhome2.jpg'
import webhome3 from '../Images/icons/webhome3.jpg'


function Nav() {
  return (
    <div>

        <section class="sec1">

            <div class="col1">
                <div class="col1a">
                    <Link to={"/"}><img src ={kiddy} width="80px" height="60px" /></Link>
                    </div>

                <Link to={"/Jeep"}><h6>Jeeps</h6></Link>
                <Link to={"/Kidscar"}><h6>Kidscar</h6></Link>
                <Link to={"/Transformer"}><h6>Transformer</h6></Link>

    </div>
        <div class="col2">
            <div class="col2a">
            <h3>SIGN UP/SIGN IN</h3>
                </div>
            <div class="col2b">
              <Link to={"/Fav"}> <img src={heart} width="23px"/></Link> 
            </div>
            <div class="col2c">
               <Link to={"/Cart"}><img src={cart} width="23px"/></Link>
            </div>
        </div>
        </section>
    
    </div>
  )
}

export default Nav