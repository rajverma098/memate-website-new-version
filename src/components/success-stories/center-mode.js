import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css"; 
import "./style.css";
import Link from 'next/link';
import { LazyLoadImage } from "react-lazy-load-image-component";

const SliderStories = () => {
    const settings = {
        className: "center",
        stagePadding: "0px",
        centerMode: true,
        focusOnSelect: true,
        infinite: true,
        centerPadding: "350px",
        dots: false,
        autoplay: true,
        slidesToScroll: 1,
        slidesToShow: 3,
        speed: 500,
      
        responsive: [
           {
            breakpoint: 3000,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 3,
               centerPadding: "150px",
            }
          },
           {
            breakpoint: 1600,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 3,
               centerPadding: "150px",
            }
          },
          {
            breakpoint: 1450,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 3,
               centerPadding: "150px",
            }
          },
          {
            breakpoint: 1024, 
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
            }
          },
          {
            breakpoint: 768, 
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              centerPadding: "15px",
            }
          },
          {
            breakpoint: 480, 
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              centerPadding: "50px",
            }
          }
        ]
      };
      

  return (
    <div className="slider-container sliderSectionShadowl slider-containerF" id="slider-container">
      <Slider {...settings}>
        <div className="slider-item">
          <Link title="electronics repair business software example" href='/customer-stories/camera-fix'>
           <LazyLoadImage
                                alt="electronics repair business software example"
                                src="https://memate-website.s3.ap-southeast-2.amazonaws.com/assets/slider/img-camera-fix-min.jpg"
                                effect="blur" 
                              />
          </Link> 
          <div className="customerstoriesitem">
              <div className="category sequel_sans_roman_head">Camera Fix</div>
              <div className="date-heading-title "><Link className="sequel_sans_roman_head" href='/customer-stories/camera-fix'>Empowering Camera Repair Shop to Manage Business and Serve Over 100 Clients Monthly</Link></div>
            </div>
            <div className="customerBrandlogo">
            <img src="https://memate-website.s3.ap-southeast-2.amazonaws.com/brand/img-logo_vnuajz.png" alt="Camera Fix Logo"  style={{ width: '175.888px' }}/>
        </div>
        </div>
        <div className="slider-item">
        <Link title="car wrap business management software" href='/customer-stories/case-study-provinyl-car-wrapping-business-software'>
        <LazyLoadImage
                                alt="car wrap business management software"
                                src="https://memate-website.s3.ap-southeast-2.amazonaws.com/assets/slider/img-pro-min.jpg"
                                effect="blur" 
                              />
        </Link> 
        <div className="customerstoriesitem">
              <div className="category sequel_sans_roman_head">PROvinyl</div>
              <div className="date-heading-title "><Link className="sequel_sans_roman_head" href='/customer-stories/case-study-provinyl-car-wrapping-business-software'>Running a Car Wrapping Company on meMate</Link></div>
            </div>
            <div className="customerBrandlogo">
            <img src="https://memate-website.s3.ap-southeast-2.amazonaws.com/brand/provinyl-logo_aezk46.png" alt="Camera Fix Logo"  style={{ width: '175.888px' }}/>
        </div>
        </div>
        <div className="slider-item">
        <Link title="software for exclusive membership services" href='/customer-stories/elite-life'>
        <LazyLoadImage
              alt="software for exclusive membership services"
              src="https://memate-website.s3.ap-southeast-2.amazonaws.com/assets/slider/img-elite-min.jpg"
              effect="blur" 
            />
        </Link> 
        <div className="customerstoriesitem">
              <div className="category sequel_sans_roman_head">Elite Life</div>
              <div className="date-heading-title"><Link className="sequel_sans_roman_head" href='/customer-stories/elite-life'>Using meMate to Run a Private Membership Club</Link></div>
            </div>
             <div className="customerBrandlogo">
            <img src="https://memate-website.s3.ap-southeast-2.amazonaws.com/brand/img-logo-elfinance-200x65_olwawn.png" alt="Camera Fix Logo"  style={{ width: '175.888px' }}/>
        </div>
        </div>
        <div className="slider-item">
        <Link title="marine service business software case study" href='/customer-stories/boat-wizard'>
        <LazyLoadImage
              alt="marine service business software case study"
              src="https://memate-website.s3.ap-southeast-2.amazonaws.com/assets/slider/img-boat-min.jpg"
              effect="blur" 
            />
        </Link> 
        <div className="customerstoriesitem">
              <div className="category sequel_sans_roman_head">Boat Wizard</div>
              <div className="date-heading-title"><Link className="sequel_sans_roman_head" href='/customer-stories/boat-wizard'>We quote and invoice all our marine engineering services.</Link></div>
            </div>
             <div className="customerBrandlogo">
            <img src="https://memate-website.s3.ap-southeast-2.amazonaws.com/brand/img-logo-w_1_1_fsfbgn.png" alt="Camera Fix Logo"  style={{ width: '175.888px' }}/>
        </div>
        </div>
        <div className="slider-item">
        <Link title="photography business management software case study" href='/customer-stories/sorted-media'>
         <LazyLoadImage
              alt="photography business management software case study"
              src="https://memate-website.s3.ap-southeast-2.amazonaws.com/assets/slider/img-sorted-min.jpg"
              effect="blur" 
            />
        </Link> 
        <div className="customerstoriesitem">
              <div className="category sequel_sans_roman_head">Sorted Media</div>
              <div className="date-heading-title"><Link className="sequel_sans_roman_head" href='/customer-stories/sorted-media'>Photography and Videography on Demand</Link></div>
            </div>
             <div className="customerBrandlogo">
            <img src="https://memate-website.s3.ap-southeast-2.amazonaws.com/brand/logo-sorted-min-200x93_1_oz8oy2.png" alt="Camera Fix Logo"  style={{ width: '175.888px' }}/>
        </div>
        </div>
     
      </Slider>
    </div>
  );
};

export default SliderStories;