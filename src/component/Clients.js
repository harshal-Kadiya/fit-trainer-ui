import React from 'react'

function Clients(props) {
    return (
        <>
            <div className='client' id='clients'>
                <div className='clientlg'>
                    <div className="d-flex flex-column align-items-center text-center">
                        <p className="text-light fs-4 fw-bold pt150">.04</p>

                        <div className="mt-5 c1">
                            <p className="display-4 fw-bold text-light">{props.title}</p>
                        </div>
                        <div className='line1 mt-5'></div>
                        <span className='text-light mt-5'>Bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id</span>
                        <span className='text-light'>elit. Duis sed odio sit amet nibh vulputate cursus.</span>
                    </div>

                    <div className='col-10 mx-auto row mt100'>
                        <div className='col-md-3'>
                            <img src={require("../img/client1.jpg")} className='img-fluid' />
                            <p className='text-light fw-bold fs-4 mt-2'>CRYSTAL MAY</p>
                            <div className='line3'></div>
                            <p className='clrb fs-5 mt-3'>Actress</p>
                        </div>

                        <div className='col-md-3'>
                            <img src={require("../img/client2.jpg")} className='img-fluid' />
                            <p className='text-light fw-bold fs-4 mt-2'>TERRY OLIVER</p>
                            <div className='line3'></div>
                            <p className='clrb fs-5 mt-3'>Athlete</p>
                        </div>


                        <div className='col-md-3'>
                        <img src={require("../img/client3.jpg")} className='img-fluid' />
                            <p className='text-light fw-bold fs-4 mt-2'>JANICE CLARK</p>
                            <div className='line3'></div>
                            <p className='clrb fs-5 mt-3'>Model</p>
                        </div>


                        <div className='col-md-3'>
                        <img src={require("../img/client4.jpg")} className='img-fluid' />
                            <p className='text-light fw-bold fs-4 mt-2'>ROY FREEMAN</p>
                            <div className='line3'></div>
                            <p className='clrb fs-5 mt-3'>Developer</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Clients
