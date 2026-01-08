import React from 'react'

function Rates(props) {
    return (
        <>
            <div className='dot1' id='rates'>
                <div className='dot1lg'>
                    <div className="d-flex flex-column align-items-center text-center">
                        <p className="text-light fs-4 fw-bold pt150">.03</p>

                        <div className="mt-5 tr1">
                            <p className="fs50 fw-bold text-light pt-2">{props.title}</p>
                        </div>

                        <div className='line1 mt-5'></div>
                        <span className='text-light mt-5'>Bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id</span>
                        <span className='text-light'>elit. Duis sed odio sit amet nibh vulputate cursus.</span>
                    </div>

                    <div className='col-10 mx-auto row mt100'>

                        <div className='col-md-4'>
                            <div className='col-md-12 box1'>
                            <p className='fs-1 text-light fw-bold mt-5 ms-3'>$250</p>
                            <p className='fs-5 text-light fw-bold mt-2 ms-3'>DIET OR FITNESS REPORT</p>
                            <div className='line3 ms-3 mt-5'></div>

                            <ul className='mt-5'>
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'>
                                <i class="fa-solid fa-check clrg d-flex align-items-center me-2"></i>Genetic sample test kit
                                </li>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'>
                                <i class="fa-solid fa-check clrg me-2"></i>Your genetic diet OR exercise report</li>
                                
                                <li className='fs-5 text-light list-unstyled'>
                                <i class="fa-solid fa-check clrg me-2"></i>Diet plan OR exercise suggestions</li>
                            </ul>
                        </div>
                        </div>

                        <div className='col-md-4'>
                            <div className='col-md-12 box2'>
                            <p className='fs-1 text-light fw-bold mt-5 ms-3 pt-5'>$500</p>
                            <p className='fs-5 text-light fw-bold mt-2 ms-3'>DIET OR FITNESS MAX</p>
                            <div className='line3 ms-3 mt-5'></div>

                            <ul className='mt-5'>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'><i class="fa-solid fa-check text-light me-2"></i>Genetic sample test kit</li>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'><i class="fa-solid fa-check text-light me-2"></i>Your genetic diet AND exercise report</li>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'><i class="fa-solid fa-check text-light me-2"></i>Diet AND Exercise Summary Infographic</li>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'><i class="fa-solid fa-check text-light me-2"></i>Diet plan</li>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'><i class="fa-solid fa-check text-light me-2"></i>Exercise Suggestions</li>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'><i class="fa-solid fa-check text-light me-2"></i>In-Body Analysis</li>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'><i class="fa-solid fa-check text-light me-2"></i>Weekly Check ups</li>
                            </ul>
                        </div>
                        </div>

                        <div className='col-md-4'>
                            <div className='col-md-12 box1'>
                        <p className='fs-1 text-light fw-bold mt-5 ms-3'>$450</p>
                            <p className='fs-5 text-light fw-bold mt-2 ms-3'>DIET OR FITNESS REPORT</p>
                            <div className='line3 ms-3 mt-5'></div>

                            <ul className='mt-3'>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'><i class="fa-solid fa-check clrg me-2"></i>Genetic sample test kit</li>
                               
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'> <i class="fa-solid fa-check clrg me-2"></i>Your genetic diet AND exercise report</li>
                               
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'> <i class="fa-solid fa-check clrg me-2"></i>Diet AND Exercise Summary Infographic</li>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'><i class="fa-solid fa-check clrg me-2"></i>Diet plan</li>
                                
                                <li className='fs-5 text-light list-unstyled d-flex align-items-center'><i class="fa-solid fa-check clrg me-2"></i>Exercise Suggestions</li>
                            </ul>
                            </div>
                        </div>

                        <div className='text-center mt100'>
                        <i class="fa-solid fa-circle-info text-light fs-4"></i>
                        <span className='fs-6 fw-bold text-light mt-2 d-block'>ALL OF THE ABOVE PLANS INCLUDE PERSONAL</span>
                         <span className='fs-6 fw-bold text-light d-block'>COUNSELING WITH ME AS WELL AS MY</span>
                          <span className='fs-6 fw-bold text-light d-block'>ASSOCIATES.</span>
                    </div>
                    </div>


                    

                </div>
            </div>
        </>
    )
}

export default Rates
