import React from 'react'


function Home(props) {
    return (
        <>
            <div className='banner'>
                <div className='bannerlg'>

                    <nav className="navbar navbar-expand-lg navbar-dark">

                        <div class="container-fluid">
                            <a class="navbar-brand" href="index.html">
                                <img src={require('../img/flogo.png')} className="ms-2 ms-md-5 img-fluid" />
                            </a>
                            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
                                <span class="navbar-toggler-icon"></span>
                            </button>
                            <div class="collapse navbar-collapse" id="mynavbar">

                                <ul class="navbar-nav ms-auto">
                                    <li class="nav-item">
                                        <a class="nav-link text-light" href="#home">HOME</a>
                                    </li>
                                    <li class="nav-item">
                                        <a class="nav-link text-light" href="#about">ABOUT ME</a>
                                    </li>
                                    <li class="nav-item">
                                        <a class="nav-link text-light" href="#training">TRAINING</a>
                                    </li>
                                    <li class="nav-item">
                                        <a class="nav-link text-light" href="#rates">RATES</a>
                                    </li>
                                    <li class="nav-item">
                                        <a class="nav-link text-light" href="#clients">CLIENTS</a>
                                    </li>
                                    <li class="nav-item">
                                        <a class="nav-link text-light" href="#testimonials">TESTIMONIALS</a>
                                    </li>
                                    <li class="nav-item">
                                        <a class="nav-link text-light" href="#gallery">GALLERY</a>
                                    </li>
                                    <li class="nav-item">
                                        <a class="nav-link text-light" href="#contact">CONTACT</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>

                    <div className='col-9 mx-auto mt-5' id='home'>
                        <div className='line1 mt170'></div>
                        <span className='fs-3 fw-bold text-light'>{props.title}</span>
                        <span className='fs-3 fw-bold clrg ms-2'>KAAN</span>

                        <p className='fs170 fw-bold text-light'>FITNESS</p>

                        <div className="trainer-container">
                            <div className='trainer'>
                                <p className='fs170 text-light'>TRAINER</p>
                            </div>
                        </div>

                        <div className='line2 mt150'></div>
                        <span className='fs-2 text-light fw-bold mt-5'>LET'S SET & REACH YOUR FITNESS</span><br></br>
                        <span className='fs-2 text-light fw-bold mt-5'>GOALS</span>

                        <button className='bt1 d-block mt-5'>CONTACT ME</button>
                    </div>



                </div>
            </div>
        </>
    )
}

export default Home
