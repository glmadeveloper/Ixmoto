import React, { useEffect } from "react";
import alShaaliMoto from "../../assets/images/al_shaali_moto.png";
import partnerLogo from "../../assets/images/partner-logo.png";
import banner from "../../assets/images/banner.png";
import arrowWhite from "../../assets/images/arrow.svg";
import arrowBlack from "../../assets/images/arrow-dark.svg";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { getAboutUsData } from "../../store/slices/aboutUsSlice";
import HelmetBase from "../../components/Helmet";
import { Link } from "react-router-dom";

const AboutUs = () => {
  const { i18n, t } = useTranslation("global");

  const dispatch = useDispatch();

  const { aboutusObj } = useSelector(state => state.aboutUsStore);
  const { common } = useSelector(state => state.commonStore);

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(getAboutUsData());
  }, [dispatch]);

  return (
    <>
      <HelmetBase
        name={aboutusObj?.name_en}
        title={aboutusObj?.meta_title}
        description={aboutusObj?.meta_description}
      />
      {/* <!-- Page Heading --> */}
      <section className="section-page-heading">
        <div className="page-heading-watermark">
          {i18n.language == "en" ? aboutusObj?.name_en : aboutusObj?.name_ar}
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-12">
              <div className="page-title">
                <h5>
                  {i18n.language == "en"
                    ? aboutusObj?.heading_en
                    : aboutusObj?.heading_ar}
                </h5>
                <h1>
                  {i18n.language == "en"
                    ? aboutusObj?.name_en
                    : aboutusObj?.name_ar}
                </h1>
                <h4>
                  {i18n.language == "en"
                    ? aboutusObj?.content_en
                    : aboutusObj?.content_ar}{" "}
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Page Heading --> */}

      {/* <!-- About Content --> */}
      <section className="section-about py-5">
        <div className="container">
          <div className="row">
            <div className="col-sm-4">
              <div className="about-image">
                <img
                  src={aboutusObj?.image}
                  className="img-fluid d-flex m-auto"
                  alt=""
                />
              </div>
            </div>
            <div className="col-sm-8">
              <p>
                {i18n.language == "en"
                  ? aboutusObj?.text_en
                  : aboutusObj?.text_ar}{" "}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- About Content --> */}

      {/* <!-- Al Shaali Branding --> */}
      <section className="section-al-shaali-branding">
        <img src={alShaaliMoto} className="img-fluid" alt="" />
      </section>
      {/* <!-- Al Shaali Branding --> */}

      {/* <!-- About Mission Vision Content --> */}
      <section className="section-mission-vision py-5">
        <div className="container">
          <div className="row">
            <div className="col-sm-6">
              <div className="text-light mb-4 text-uppercase">
                <h4>
                  {" "}
                  {i18n.language == "en"
                    ? aboutusObj?.section1_title_en
                    : aboutusObj?.section1_title_ar}
                </h4>
              </div>
              <p>
                {i18n.language == "en"
                  ? aboutusObj?.section1_content_en
                  : aboutusObj?.section1_content_ar}
              </p>
            </div>
            <div className="col-sm-6">
              <div className="text-light mb-4 text-uppercase">
                <h4>
                  {i18n.language == "en"
                    ? aboutusObj?.section2_title_en
                    : aboutusObj?.section2_title_ar}{" "}
                </h4>
              </div>
              <p>
                {i18n.language == "en"
                  ? aboutusObj?.section2_content_en
                  : aboutusObj?.section2_content_ar}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- About Mission Vision Content --> */}

      {/* <!-- Partners Logos --> */}
      <section
        className="section-partners-logos"
        style={{
          backgroundImage: "url(" + aboutusObj?.our_partner_banner_image + ")",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="text-light text-center mb-5">
              <h3 className="text-uppercase fw-7">
                {i18n.language == "en"
                  ? aboutusObj?.our_partner_title_en
                  : aboutusObj?.our_partner_title_ar}
              </h3>
            </div>
          </div>
          <div className="row align-items-center">
            {aboutusObj?.partners?.map((partner, index) => {
              return (
                <div className="col" key={index}>
                  <div className="partner-logo">
                    <img src={partner?.image} className="img-fluid" alt="" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* <!-- Partners Logos --> */}

      {/* <!-- Section Categories --> */}
      <section className="section-categories py-5">
        <div className="container-fluid">
          <div className="row">
            {aboutusObj?.categories?.map((category, index) => {
              if (index == 0 || index == 1) {
                return (
                  <div className="col-sm-6" key={index}>
                    <div className="category-box">
                      <div className="watermark-text">
                        {i18n.language == "en"
                          ? category?.name_en
                          : category?.name_ar}
                      </div>
                      <div className="category-content position-relative">
                        <div>
                          <h4>
                            {" "}
                            {i18n.language == "en"
                              ? aboutusObj?.heading_en
                              : aboutusObj?.heading_ar}
                          </h4>
                          <h3>
                            {i18n.language == "en"
                              ? category?.name_en
                              : category?.name_ar}
                          </h3>
                        </div>
                        <Link
                          to={`/${category?.name_en.toLowerCase()}`}
                          className="shopnow"
                        >
                          {t("shopNow")} <img src={arrowBlack} alt="" />
                        </Link>
                      </div>
                      <div className="category-image position-relative">
                        <img
                          src={category?.image}
                          className="img-fluid"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                );
              } else {
                return (
                  <div className="col-sm-4" key={index}>
                    <div
                      className={`category-box ${
                        aboutusObj?.categories?.length - 1 == index
                          ? "category-box-accessories"
                          : ""
                      }`}
                    >
                      <div className="watermark-text">
                        {i18n.language == "en"
                          ? category?.name_en
                          : category?.name_ar}
                      </div>
                      <div className="category-content position-relative">
                        <div>
                          <h4>
                            {" "}
                            {i18n.language == "en"
                              ? aboutusObj?.heading_en
                              : aboutusObj?.heading_ar}
                          </h4>
                          <h3>
                            {i18n.language == "en"
                              ? category?.name_en
                              : category?.name_ar}
                          </h3>
                        </div>
                        <a href="#" className="shopnow">
                          {t("shopNow")} <img src={arrowBlack} alt="" />
                        </a>
                      </div>
                      <div className="category-image category-image-4 position-relative">
                        <img
                          src={category?.image}
                          className="img-fluid"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                );
              }
            })}
          </div>
          <div className="row">
            <div className="col-sm-12">
              <div className="custom-text-infographics">
                <h5>
                  {" "}
                  {i18n.language == "en"
                    ? aboutusObj?.heading_en?.slice(0, 5)
                    : aboutusObj?.heading_ar?.slice(0, 5)}
                </h5>
                <span>
                  {i18n.language == "en"
                    ? aboutusObj?.heading_en?.slice(5)
                    : aboutusObj?.heading_ar?.slice(5)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Section Categories --> */}

      {/* <!-- Section Discount --> */}
      <section className="section-discount">
        <img src={common?.coupon_banner} className="img-fluid" alt="" />
        <div className="discount-text">
          <div className="container-fluid">
            <div className="row align-items-center">
              <div className="col-sm-6">
                <div className="discount-code">
                  {i18n.language == "en"
                    ? common?.description_en
                    : common?.description_ar}{" "}
                  <br />
                  <span>{common?.coupon_code}</span>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="discount-percentage">
                  <div className="percentage">{common?.coupon_percentage}</div>
                  <div className="text-center">
                    <span>%</span>
                    {t("off")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Section Discount --> */}
    </>
  );
};

export default AboutUs;
