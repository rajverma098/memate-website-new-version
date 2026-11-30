
import Images from "../../assests/images";
import Link from "next/link";
import PartenerButtons from "../../layout/hover-button/PartenerButtons";

const HeaderNewBusiness = () => {
  return (
    <header className="navbar1">
      <div className="navbar-container">
        <div className="navbar-logo-wrapper1">
          <Link href="/" aria-label="Go to homepage">
            <img
              src={Images.logo3}
              alt="MeMate Logo"
            />
          </Link>
        </div>

        <div className="dflexbannerbtn dflexbannerHeaderbtn dflexbannerbtnp">
          <div className="request-btn">
            <Link
              href="https://app.memate.com.au/requestdemo"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-btn--get-started navbar-link"
            >
              <PartenerButtons text="Book demo" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderNewBusiness;
