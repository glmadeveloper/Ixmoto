import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import arrowWhite from "../../assets/images/arrow.svg";
// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

// import required modules
import { Navigation, Autoplay } from "swiper/modules";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const HomeSwiper = ({ banners }) => {
  const { i18n, t } = useTranslation("global");

  return (
    <>
      {banners?.map((banner, index) => {
        return (
          <div className="container" key={index}>
            <div className="slider-main">
              <div className="row align-items-center">
                <div className="col-sm-6">
                  <div className="slider-image">
                    <div className="watermark-text">
                      {i18n.language == "en"
                        ? banner?.product_name_en?.length > 10
                          ? banner?.product_name_en.slice(0, 10) + "..."
                          : banner?.product_name_en
                        : banner?.product_name_ar?.length > 10
                        ? banner?.product_name_ar.slice(0, 10) + "..."
                        : banner?.product_name_ar}
                    </div>
                    <img
                      src={banner.product_image}
                      className="img-fluid"
                      alt=""
                    />
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="slider-content">
                    <h2>
                      {i18n.language == "en"
                        ? banner?.product_name_en?.length > 16
                          ? banner?.product_name_en.slice(0, 16) + "..."
                          : banner?.product_name_en
                        : banner?.product_name_ar?.length > 16
                        ? banner?.product_name_ar.slice(0, 16) + "..."
                        : banner?.product_name_ar}
                    </h2>
                    <h5>
                      {i18n.language == "en"
                        ? banner?.description_en?.length > 150
                          ? banner?.description_en.slice(0, 150) + "..."
                          : banner?.description_en
                        : banner?.description_ar?.length > 150
                        ? banner?.description_ar.slice(0, 150) + "..."
                        : banner?.description_ar}{" "}
                    </h5>
                    <div className="buttons-more mt-4">
                      <Link
                        to={`/product-detail/${banner.sku}`}
                        className="btn btn-outline-light arrow-animation me-4"
                      >
                        {t("seeMore")}{" "}
                        <span className="arrow arrow-black"></span>
                      </Link>
                      <Link
                        to={`/product-detail/${banner.sku}`}
                        className="btn btn-outline-light arrow-animation"
                      >
                        {t("addToCart")}{" "}
                        <span className="arrow arrow-black"></span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default HomeSwiper;
