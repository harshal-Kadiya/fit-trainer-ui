import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from "lucide-react";
import img1 from "../img/g1.jpg";
import img2 from "../img/g2.jpg";
import img3 from "../img/g3.jpg";
import img4 from "../img/g4.jpg";
import img5 from "../img/g5.jpg";
import img6 from "../img/g6.jpg";

function Gallery(props) {

  
const images = [img1, img2, img3, img4, img5, img6];

  const [index, setIndex] = useState(0);
  const totalImages = images.length;

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(interval);
  }, [index]);

  const nextSlide = () => {
    setIndex((prevIndex) => (prevIndex + 1) % totalImages);
  };

  const prevSlide = () => {
    setIndex((prevIndex) => (prevIndex - 1 + totalImages) % totalImages);
  };

  const getImagesToShow = () => {
    let newImages = [];
    for (let i = 0; i < 5; i++) {
      newImages.push(images[(index + i) % totalImages]);
    }
    return newImages;
  };

  return (
    <>
      <div className='dot2' id='gallery'>
        <div className='dot2lg'>
          <div className='col-10 mx-auto'>
            <p className='text-light fs-5 fw-bold pt150'>.06</p>
            <div className='mt-5 g1'>
              <p className='display-6 fw-bold text-light pt-2'>{props.title}</p>
              <div className='line1 mt-5'></div>
              <span className='text-light d-block mt-5'>
                Bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit.
              </span>
              <span className='text-light'>Duis sed odio sit amet nibh vulputate cursus.</span>
            </div>
          </div>
        </div>
      </div>
      <div className="carousel-container">
      <div className="carousel-wrapper">
        <div
          className="carousel-slide"
          style={{
            display: "flex",
            transition: "transform 0.5s ease-in-out",
          }}
        >
          {getImagesToShow().map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Slide ${i}`}
              className="carousel-image"
              style={{ width: "20%" }} // Show exactly 5 images
            />
          ))}
        </div>
      </div>

      <button className="carousel-button left-button" onClick={prevSlide}>
        <ChevronLeft size={32} />
      </button>
      <button className="carousel-button right-button" onClick={nextSlide}>
        <ChevronRight size={32} />
      </button>
    </div>
    </>
  );
}

export default Gallery;