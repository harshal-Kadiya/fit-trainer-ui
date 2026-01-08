import React from 'react'

function About(props) {
  return (
    <>
                  <div className='dot' id='about'>
                <div className='dotlg'>
                    <div className='col-10 mx-auto row'>
                        <div className='col-md-6'>
                            <div className='about img-fluid'></div>
                        </div>

                        <div className='col-md-6'>
                            <p className='text-light mt200 fs-4 fw-bold'>.01</p>

                            <div className='mt-5 a1'>
                                <p className='display-1 fw-bold text-light'>{props.title}</p>
                            </div>
                            <div className='line1 mt-5'></div>
                        <p className='text-light fw-bold fs-3 mt-5'>LOREM QUIS BIBENDUM AUCTOR, NISI ELIT CONSEQUAT IPSUM, NEC SAGITTIS.</p>

                        <p className='text-light fs-5 mt-2'>Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit. Nam nec tellus a odio tincidunt auctor a ornare odio.</p>

                        <p className='text-light fs-5'>Bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit. Nam nec tellus a odio tincidunt auctor.</p>

                        <p className='text-light fs-5'>Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan.</p>
                    
                        </div>
                    </div>
                </div>
            </div>
    </>
  )
}

export default About
