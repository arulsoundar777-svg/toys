import React from 'react'
import './Home.css';
import webhome from '../Images/icons/webhome.jpg'
import webhome2 from '../Images/icons/webhome2.jpg'
import webhome3 from '../Images/icons/webhome3.jpg'
import { Link } from 'react-router-dom';
import jeep1 from '../Images/jeep/jeep1.jpg'
import toy1 from '../Images/remotecar/toy1.jpg'
import tans4 from '../Images/transformer/tans4.jpg'


const Home = () => {
  return (
    <div>
        <section className='sec2'>
        <div id="carouselExampleCaptions" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner caro1">
    <div class="carousel-item active">
      <img className='img1' src={webhome2} />
      <div class="carousel-caption d-none d-md-block">
        <h5>Remote cars</h5>
      </div>
    </div>
    <div class="carousel-item">
       <img className='img1' src={webhome} />
      <div class="carousel-caption d-none d-md-block">
        <h5>Action toys</h5>
      </div>
    </div>
    <div class="carousel-item">
      <img className='img1' src={webhome3} />
      <div class="carousel-caption d-none d-md-block">
        <h5>Transformers</h5>
      </div>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
    </section> 
    <section class="card3">
        <div class="container">
  <div class="row ">
    <div class="col-4 homecard">
        <div class="card" >
  <Link to={"/Jeep"}><img src={jeep1} width={300}/></Link>
  <div class="card-body">
    <p class="card-text"><h4 class="h1home" >Kids motar Jeep</h4></p>
  </div>
</div>
    </div>
    <div class="col-4 homecard">
        <div class="card" >
  <Link to={"/Transformer"}><img src={tans4}width={300} /></Link>
  <div class="card-body">
    <p class="card-text"><h4 class="h1home">Kids Transformers toys</h4></p>
  </div>
</div>
    </div>
    <div class="col-4 homecard">
        <div class="card" >
  <Link to={"/Kidscar"}><img src={toy1} width={300}/></Link>
  <div class="card-body">
    <p class="card-text"><h4 class="h1home">Remotecar for Kids</h4></p>
  </div>
</div>
    </div>
   
  </div>
</div>
    </section>
    <hr/>
    </div>
  )
}

export default Home