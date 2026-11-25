import React from "react";
import style from './agile.module.scss';
import DarkMemateBlackBut from "@/layout/hover-button/DarkMemateBlackBut";
const ElectronicDifference = () => {
  return (
<>
<div className={`${style.flexboxWrap} ${style.bgContentWrap} ${style.sectionTopSpace}`}>
<div className={`${style.flexImageBox} ${style.spacingLeft}`}>
  <img src="https://memate-website.s3.ap-southeast-2.amazonaws.com/assets/Messages.svg" alt="Messages"/>
</div>
<div className={`${style.spacingRight} ${style.flexContentWrap} bottomSpaceParagraph`}>
<h4>Seamless</h4>
<h3>Seamless</h3>
<h2>Communication 
and Task Management</h2>
    <p>meMate’s internal chat helps your team resolve issues quickly, while notes allow for effective 
      communication and information sharing. The task management feature 
      lets you run your entire business from one platform, keeping everything organised and efficient.</p>
       <div className="spaceButtonGap">
       <DarkMemateBlackBut
      link2="/features/time-tracking-software"
      className="alignLeft"
      buttonTextlight="Chat"
      showButton2={true}
    />
     </div>

</div>

</div>
</> 
  );
};

export default ElectronicDifference;



