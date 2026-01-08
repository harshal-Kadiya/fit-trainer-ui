import React from 'react'

function Testimonials(props) {
    return (
        <>
            <div className='testi' id='testimonials'>
                <div className='testilg'>
                    <div className="d-flex flex-column align-items-center text-center">
                        <p className="text-light fs-4 fw-bold pt150">.05</p>

                        <div className="mt-5 te1">
                            <p className="display-4 fw-bold text-light pt-2">{props.title}</p>
                        </div>
                        <div className='line1 mt-5'></div>
                    </div>

                    <div className='col-10 mx-auto row mt100'>
                        <div className='col-md-3'>
                        <i class="fa-solid fa-quote-right fs-1 clrg"></i>
                        <span className='d-block fs-4 fw-bold text-light'>JUDY VALDEZ</span>
                        <div className='line3 mt-2'></div>
                        <p className='text-light mt-2'>Dancer</p>
                        </div>
                        <div className='col-md-9 mt-4'>
                            <span className='mt-5 text-light'>Auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus.</span>
                            <span className='text-light d-block'>Sed non mauris vitae erat consequat auctor eu in elit. Class aptent taciti sociosqu ad litora torquent per</span>
                            <span className='text-light'>conubia nostra, per inceptos himenaeos. Mauris in erat justo.</span>
                        </div>
                    </div>
                    <div className='col-10 mx-auto'>
                        <div className='bor'></div>
                    </div>

                    <div className='col-10 mx-auto row mt100'>
                        <div className='col-md-3'>
                        <i class="fa-solid fa-quote-right fs-1 clrg"></i>
                        <span className='d-block fs-4 fw-bold text-light'>TERRY BARRETT</span>
                        <div className='line3 mt-2'></div>
                        <p className='text-light mt-2'>Boxer</p>
                        </div>
                        <div className='col-md-9 mt-4'>
                            <span className='mt-5 text-light'>Nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus. Sed non</span>
                            <span className='text-light d-block'>mauris vitae erat consequat auctor eu in elit. Class aptent taciti sociosqu ad litora torquent per conubia</span>
                            <span className='text-light'>nostra, per inceptos himenaeos. Mauris in erat.</span>
                        </div>
                    </div>
                    <div className='col-10 mx-auto'>
                        <div className='bor'></div>
                    </div>


                    <div className='col-10 mx-auto row mt100'>
                        <div className='col-md-3'>
                        <i class="fa-solid fa-quote-right fs-1 clrg"></i>
                        <span className='d-block fs-4 fw-bold text-light'>KYLE LAWSON</span>
                        <div className='line3 mt-2'></div>
                        <p className='text-light mt-2'>Dancer</p>
                        </div>
                        <div className='col-md-9 mt-4'>
                            <span className='mt-5 text-light'>Consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus. Sed non mauris</span>
                            <span className='text-light d-block'>vitae erat consequat auctor eu in elit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per</span>
                            <span className='text-light'>inceptos himenaeos.</span>
                        </div>
                    </div>
                    <div className='col-10 mx-auto'>
                        <div className='bor'></div>
                    </div>

                    <div className='col-10 mx-auto row mt100'>
                        <div className='col-md-3'>
                        <i class="fa-solid fa-quote-right fs-1 clrg"></i>
                        <span className='d-block fs-4 fw-bold text-light'>JORDAN CARROL</span>
                        <div className='line3 mt-2'></div>
                        <p className='text-light mt-2'>Runner</p>
                        </div>
                        <div className='col-md-9 mt-4'>
                            <span className='mt-5 text-light'>Bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh</span>
                            <span className='text-light d-block'>vulputate cursus. Sed non mauris vitae erat consequat auctor eu in elit. Class aptent taciti sociosqu ad litora</span>
                            <span className='text-light'>torquent per conubia nostra, per inceptos himenaeos.</span>
                        </div>
                    </div>
                    <div className='col-10 mx-auto'>
                        <div className='bor'></div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Testimonials
