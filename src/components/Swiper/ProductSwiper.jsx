import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

// import required modules
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import { useTranslation } from "react-i18next";

const ProductSwiper = ({ images }) => {
  const { i18n, t } = useTranslation("global");
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <>
      {" "}
      <Swiper
        className="bigImage"
        dir={i18n.language == "en" ? "ltr" : "rtl"}
        spaceBetween={30}
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
        modules={[FreeMode, Navigation, Thumbs]}
        // className="mySwiper2"
      >
        {images?.length
          ? images?.map((img, index) => {
              return (
                <SwiperSlide key={index}>
                  <div className="d-flex justify-content-center align-items-center">
                    <img
                      src={img.image}
                      className="img-fluid"
                      alt=""
                      height={400}
                      width={380}
                    />
                  </div>
                </SwiperSlide>
              );
            })
          : null}
      </Swiper>
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={20}
        direction="vertical"
        navigation={true}
        slidesPerView={3.5}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="smallImage"
        dir={i18n.language == "en" ? "ltr" : "rtl"}
      >
        {images?.length
          ? images?.map((img, index) => {
              return (
                <SwiperSlide key={index}>
                  <img
                    src={img.image}
                    className="img-fluid"
                    alt=""
                    height={80}
                    width={80}
                  />
                </SwiperSlide>
              );
            })
          : null}
      </Swiper>
    </>
  );
};

export default ProductSwiper;
