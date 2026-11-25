 import "./style.css";
import React from "react";
import Link from "next/link";
import NewsSchema from "../blog/news-schema";
const arrowIconBack = "https://memate-website.s3.ap-southeast-2.amazonaws.com/assets/arrowIconBack.svg";
const TOS = () => {
  const breadcrumbList = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://memate.com.au/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Terms of use",
      "item": "https://memate.com.au/terms"
    },
  ]
} ;

const article =  {
  type: "terms",
  headline: "Terms of Use | meMate Business Software Australia",
  author: "admin",
  publisherName: "Terms of use",
  publisherLogo: "https://memate-website.s3.ap-southeast-2.amazonaws.com/assets/logo.svg",
  keywords: "Terms of Use | meMate Business Software Australia",

} 


  return (
    <>
 {article && breadcrumbList && <NewsSchema article={article} breadcrumbList={breadcrumbList} />}
         <div className="conditionWrrapperF">
                     <div className="pageBreadcrumbs">
                          <ul>
                            <li><Link href="/">Home</Link></li>/<li> <Link className="MainPageLink" href="/terms">Terms of use</Link></li>
                          </ul>
                          <Link href="/" className="backButStories"><img src={arrowIconBack} alt="Arrow"/> Back</Link>
                        </div>
                <div className="tmsheadF">
                 <p className="tos-section-headingF" id="section1">
                   meMate
                 </p>
                <h1 className="blackH1Tag smokeyGradient1">Terms & Conditions</h1>
             </div>
             </div>
      {/* <MiddleSection /> */}
         <main className="mx-auto max-w-4xl px-4 py-10 text-sm leading-relaxed newPrivacyPlicy text-slate-800">
      <h2 className="mb-6 text-3xl font-semibold">Website Terms of Use</h2>

      <p className="mb-4">
      Use of this website is subject to the terms of this Website Terms of Use, as amended from time to time. If you do not agree to these terms, you should immediately cease using this website. The terms of this Website Terms of Use do not exclude, restrict, or modify:
      </p>
<ul class="listMargin">
         <li class="paraTextTos">the application of any provision of the Australian Consumer Law (whether applied as a law of the Commonwealth or any State or Territory of Australia) (ACL); </li>
         <li class="paraTextTos">the exercise of any right or remedy conferred by the ACL; or </li>
         <li class="paraTextTos">the liability of meMate for a failure to comply with any applicable consumer guarantees where to do so would:</li>
         <li class="paraTextTos">contravene the ACL; or</li>
         <li class="paraTextTos">cause any part of this Website Terms of Use to be void. </li>
      </ul>
      <ul class="listMargin">
         <li class="paraTextTos">the application of any provision of the Australian Consumer Law (whether applied as a law of the Commonwealth or any State or Territory of Australia) (ACL); </li>
         <li class="paraTextTos">the exercise of any right or remedy conferred by the ACL; or </li>
         <li class="paraTextTos">the liability of meMate for a failure to comply with any applicable consumer guarantees where to do so would:</li>
         <li class="paraTextTos">contravene the ACL; or</li>
         <li class="paraTextTos">cause any part of this Website Terms of Use to be void. </li>
      </ul>

  <h3>Notice specific to software available on this website</h3>
  <p>Any software downloaded from this website is governed by the terms of the end-user license agreement (EULA), which accompanies or is included with the software. Any reproduction or redistribution of the software not in accordance with the EULA is prohibited by law.</p>
  <br></br>
    <p>
 Without limiting the foregoing, reproduction or copying of the software to any other server, site, or location for subsequent reproduction or redistribution is expressly prohibited.
  </p>
        <h3 className="mb-3 text-xl font-semibold">meMate does not provide Tax Advice</h3>
         <p class='paraTextTos'>meMate is not a registered entity pursuant to the Tax Agent Services Act 2009 (TASA) and therefore cannot provide taxation advice to clients. If you have a query concerning taxation, including filing your BAS return or annual tax statements, you should consult with your accountant or other registered tax adviser.</p>
        <h3>Links to third-party sites</h3>
        <p class='paraTextTos'>Some links on this website will let you leave this site. The linked sites are not under the control of meMate, and meMate is not responsible for their operation or contents. These links are provided as a convenience and do not imply an endorsement of the site by meMate.</p>
        <h3 className="mb-3 text-xl font-semibold">Applicable law</h3>
        <p class='paraTextTos'>This website is operated and provided from Australia. Your use of this website is governed by the laws of Victoria, Australia.</p>
    <p class='paraTextTos'>This website may be accessed throughout Australia and overseas. meMate makes no representations that the content of this website complies with the laws (including intellectual property laws) of any country outside Australia. If you access this website from outside Australia, you do so at your own risk and are responsible for complying with the laws in the place where you access this website.</p>
        <h3 className="mb-3 text-xl font-semibold">Intellectual property rights</h3>
        <p class='paraTextTos'>meMate and the meMate logo are registered trademarks of meMate Enterprise Pty  Limited. Other product and company names mentioned on this website might be the trademarks of their respective owners.</p>
    <p class='paraTextTos'>Copyright in this website is owned by meMate Enterprise Pty  Limited.</p>
        <h3 className="mb-3 text-xl font-semibold">Shopping cart</h3>
       <p class='paraTextTos'>meMate’s websites include an electronic shopping cart. In the event that you commence but do not complete a transaction, meMate or its agents may use the information you have entered to contact you by email to either:</p>
    <p class='paraTextTos'>(a) remind you that the transaction remains incomplete; or</p>
    <p class='paraTextTos'>(b) understand why the transaction did not complete (‘Follow-Up Email’).</p>
    <p class='paraTextTos'>By using meMate’s websites, you consent to receiving such Follow-Up Emails. If you do receive a Follow-Up Email, you can request that meMate not make further contact regarding the incomplete transaction.</p>
    <h3>Account Cancellation & Data Retention</h3>
    <p class='paraTextTos'>If your Organisation account with memate is cancelled or deactivated, all data linked to the Organisation — including projects, jobs, shifts, communication, and files — will be retained for <b>50 days</b> from the date of cancellation. After that, all Organisation data will be permanently deleted from memate servers.</p>
    <p class='paraTextTos'>During this 50-day period, the Organisation may contact memate to retrieve or migrate data. After the retention window, no recovery will be possible.</p>
    <h3>User Disconnection from Organisation</h3>
     <p class='paraTextTos'>If you are removed or disconnected from an Organisation within memate (e.g., due to role change, contract end, or admin removal), your access to Organisation data will immediately be restricted.</p>
    <p class='paraTextTos'>Any data you’ve submitted (jobs, messages, timesheets, photos, etc.) remains the property of the Organisation and will stay within its account.</p>
    <p class='paraTextTos'>You will have <b>14 days</b> to access and download your personal records or exported logs (where available) from your memate app before your user data access is permanently removed.</p>
   
  
    </main>
      <div>

      </div>
  
    </>
  );
};

export default TOS;



