import React from 'react'

function Contact(props) {
    return (
        <>
            <div className='contact' id='contact'>
                <div className='contactlg'>
                    <div className='col-10 mx-auto row'>
                        <div className='col-md-6 mt100'>
                            <div className='mt-5 t1'>
                                <p className='display-6 fw-bold text-light'>{props.title}</p>
                                <div className='line1 mt-5'></div>
                                <span className='text-light d-block mt-5'>Nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis</span>
                                <span className='text-light'>sed odio sit amet nibh vulputate cursus.</span>
                                <div className='d-block mt-5'>
                                    <i class="fa-solid fa-phone-flip text-light me-4 fs-5"></i>
                                    <span className='text-light fs-5'>929-242-6868</span>
                                </div>

                                <div className='d-block mt-2'>
                                    <i class="fa-solid fa-envelope text-light me-4 fs-5"></i>
                                    <span className='text-light fs-5'>contact@enroll.com
                                    </span>
                                </div>
                                <div className='mt100'>
                                    <span className='text-light fs-1 fw-bold pt-5'>FOLLOW</span>
                                    <span className='textb fs-1 fw-bold ms-3'>ME</span>
                                </div>

                                <div className='mt-5 d-flex'>
                                    <div className='boi1'>
                                        <i class="fa-brands fa-facebook-f p-3 ms-1"></i>
                                    </div>
                                    <div className='boi1 ms-2'>
                                        <i class="fa-brands fa-twitter p-3 ms-1"></i>
                                    </div>
                                    <div className='boi1 ms-2'>
                                        <i class="fa-brands fa-google-plus-g p-3 ms-1"></i>
                                    </div>
                                    <div className='boi1 ms-2'>
                                        <i class="fa-brands fa-instagram p-3 ms-1"></i>
                                    </div>
                                </div>
                            </div>

                        </div>
                        <div className='col-md-6 mt160'>
                            <span className='fs-1 fw-bold text-light'>HAVE</span>
                            <span className='fs-1 fw-bold textg ms-3'>QUESTIONS?</span>
                            <form className='mt-5'>
                                <input type='text' placeholder='Your Name' className='h50 w80' />
                                <br></br><br></br>
                                <input type='email' placeholder='Your Email' className='h50 w80' />
                                <br></br><br></br>
                                <input type='text' placeholder='Your Message' className='h120 w80' />
                                <br></br><br></br>
                                <button className='bts'>SEND MESSAGE</button>
                            </form>
                        </div>
                    </div>

                    <div className='border mt200'></div>
                    <div className='col-11 mx-auto row' style={{height: "150px"}}>
                        <div className='col-md-4 align-content-center'>
                            <p className='text-light'>Copyright © 2025 Fitness Trainer</p>
                        </div>
                        <div className='col-md-4'></div>
                        <div className='col-md-4 align-content-center'>
                            <p className='text-light'>Powered by Fitness Trainer</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contact
