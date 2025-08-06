import React, { useEffect } from "react";
import instagramImg from "../../assets/images/instagram.jpg";
import arrowWhite from "../../assets/images/arrow.svg";
import arrowBlack from "../../assets/images/arrow-dark.svg";
import { useTranslation } from "react-i18next";
import HelmetBase from "../../components/Helmet";
import { useDispatch, useSelector } from "react-redux";
import { getHomeData, handleFavorite } from "../../store/slices/homeSlice";
import { Link } from "react-router-dom";
import StarsRating from "react-star-rate";
import { addUserWishlist } from "../../store/slices/userSlice";
import { dropdownToggle } from "../../store/slices/commonSlice";
import HomeSwiper from "../../components/Swiper/HomeSwiper";
import { RWebShare } from "react-web-share";
const Home = () => {
  const { i18n, t } = useTranslation("global");

  const dispatch = useDispatch();

  const token = localStorage.getItem("token");

  const { homeObj, products } = useSelector(state => state.homeStore);
  const { common } = useSelector(state => state.commonStore);

  const fetchHomeData = async () => {
    await dispatch(getHomeData());
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    fetchHomeData();
  }, [dispatch]);

  const favorite = (id, favorite) => {
    let prdts;
    let formData = new FormData();

    if (token) {
      if (favorite === 1) {
        prdts = products?.map(item => {
          return item.id === id ? { ...item, is_favorite: 0 } : item;
        });
        dispatch(handleFavorite(prdts));
        formData.append("product_id", id);
        formData.append("status", 0);
      } else {
        prdts = products?.map(item => {
          return item.id === id ? { ...item, is_favorite: 1 } : item;
        });
        formData.append("product_id", id);
        formData.append("status", 1);

        dispatch(handleFavorite(prdts));
      }
      dispatch(addUserWishlist(formData));
    } else {
      dispatch(dropdownToggle());
      window.scrollTo(0, 0);
    }
  };

  return (
    <>
      <HelmetBase name={"Home"} title={"Home"} description={"Home"} />

      {/* Section Slider */}
      <section className="section-slider">
        <HomeSwiper banners={homeObj?.banners_slider} />
        <div className="social-icons">
          <Link to={common?.uae_instagram} target="_blank">
            <i className="fa-brands fa-instagram"></i>
          </Link>
          <Link to={common?.uae_facebook} target="_blank">
            <i className="fa-brands fa-facebook-f"></i>
          </Link>
          <Link to={common?.uae_vimeo} target="_blank">
            <i className="fa-brands fa-youtube"></i>
          </Link>
        </div>
      </section>

      {/*End Section Slider */}

      {/* Section Discount */}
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
      {/* Section Discount */}

      {/* Section Categories  */}
      <section className="section-categories py-5">
        <div className="container-fluid">
          <div className="row">
            {homeObj?.categories?.map((category, index) => {
              if (index == 0 || index == 1) {
                return (
                  <div className='col-sm-6' key={index}>
                    <div className='category-box'>
                      <div className='watermark-text'>
                        {i18n.language == 'en' ? category.name_en : category.name_ar}
                      </div>

                      <div className='category-content position-relative'>
                        <div>
                          <h4>
                            {' '}
                            {i18n.language == 'en' ? category.heading_en : category.heading_ar}
                          </h4>
                          <h3>{i18n.language == 'en' ? category.name_en : category.name_ar}</h3>
                        </div>
                        <Link
                          to={`/${category.name_en.toLowerCase()}`}
                          className='shopnow arrow-animation'
                        >
                          {t('shopNow')} <span className='arrow-dark'></span>
                        </Link>
                      </div>
                      <div className='category-image position-relative'>
                        <img src={category.image} className='img-fluid' alt='' />
                      </div>
                    </div>
                  </div>
                );
              } else {
                return (
                  <div className='col-sm-4' key={index}>
                    <div
                      className={`category-box ${
                        homeObj?.categories?.length - 1 == index ? 'category-box-accessories' : ''
                      }`}
                    >
                      <div className='watermark-text'>
                        {i18n.language == 'en' ? category.name_en : category.name_ar}
                      </div>
                      <div className='category-content position-relative'>
                        <div>
                          <h4>
                            {' '}
                            {i18n.language == 'en' ? category.heading_en : category.heading_ar}
                          </h4>
                          <h3>{i18n.language == 'en' ? category.name_en : category.name_ar}</h3>
                        </div>
                        <Link
                          to={`/${category.name_en.toLowerCase()}`}
                          className='shopnow arrow-animation'
                        >
                          {t('shopNow')} <span className='arrow-dark'></span>
                        </Link>
                      </div>
                      <div className='category-image category-image-4 position-relative'>
                        <img src={category.image} className='img-fluid' alt='' />
                      </div>
                    </div>
                  </div>
                );
              }
            })}
          </div>
        </div>
      </section>
      {/*  Section Categories*/}

      {/* Section Products */}
      <section className="section-products">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="title text-light mb-5">
                <h2>
                  {i18n.language == "en"
                    ? homeObj?.product_section_titile_en
                    : homeObj?.product_section_titile_ar}
                </h2>
                <h5>
                  {i18n.language == "en"
                    ? homeObj?.product_section_content_en
                    : homeObj?.product_section_content_ar}
                </h5>
              </div>
            </div>
          </div>
          <div className="row">
            {products?.map((product, index) => {
              let shareData = {
                url: `/product-detail/${product.sku}`,
              };
              return (
                <div className="col-sm-4" key={index}>
                  <div className="prodcut-box">
                    <div className="product-image">
                      {product?.tag == "1" ? (
                        <div className="tag"> {t("new")}</div>
                      ) : product?.tag == "2" ? (
                        <div className="tag"> {t("sale")}</div>
                      ) : (
                        <></>
                      )}

                      <img
                        src={product?.image}
                        className="img-fluid product-thumbnail"
                        alt=""
                      />
                      <div className="product-image-overlay">
                        <button
                          className="product-wishlist"
                          onClick={() =>
                            favorite(product.id, product.is_favorite)
                          }
                        >
                          <i
                            className={
                              product.is_favorite == 1
                                ? "fa-solid fa-heart"
                                : "fa-regular fa-heart"
                            }
                          ></i>
                        </button>
                        <RWebShare data={shareData}>
                          <button className="product-share">
                            <i className="fa-solid fa-share-nodes"></i>
                          </button>
                        </RWebShare>
                        <div>
                          <Link
                            to={`/product-detail/${product.sku}`}
                            className="btn btn-outline-light arrow-animation"
                          >
                            {t("seeMore")}{" "}
                            <span className="arrow arrow-black"></span>
                          </Link>
                          <Link
                            to={`/product-detail/${product.sku}`}
                            className="btn btn-outline-light arrow-animation"
                          >
                            {t("addToCart")}{" "}
                            <span className="arrow arrow-black"></span>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="product-content">
                      <div className="product-category-rating">
                        <div className="product-category">
                          {" "}
                          {i18n.language == "en"
                            ? product?.category_name_en
                            : product?.category_name_ar}
                        </div>

                        <StarsRating
                          value={Number(product?.avg_rating)}
                          disabled
                          classNamePrefix="product-rating"
                        />
                      </div>
                      <div className="product-title-price">
                        <h3 className="product-title">
                          <Link to={`/product-detail/${product.sku}`}>
                            {i18n.language == "en"
                              ? product?.name_en?.length > 15
                                ? product?.name_en 
                                : product?.name_en
                              : product?.name_ar?.length > 15
                              ? product?.name_ar
                              : product?.name_ar}
                          </Link>
                        </h3>
                        <div className="product-price">
                          {Number(product?.regular_price) !=
                          Number(product?.selling_price) ? (
                            <>
                              <div className="old-price">
                                AED {product?.regular_price}
                              </div>
                              AED {product?.selling_price}
                            </>
                          ) : (
                            <> {product?.selling_price}</>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="row">
            <div className="col-sm-12">
              <div className="custom-text-infographics">
                <h5>
                  {i18n.language == "en"
                    ? homeObj?.banner_title_en
                    : homeObj?.banner_title_ar}
                </h5>
                <span>
                  {i18n.language == "en"
                    ? homeObj?.banner_text_en
                    : homeObj?.banner_text_ar}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Section Products */}

      {/* Advertise Banner */}
      <section className="section-advertise-banner">
        <img
          src={homeObj?.advertise_banner_image}
          className="img-fluid"
          alt=""
        />
      </section>
      {/* Advertise Banner */}

      {/* Featured Category */}
      <section className="section-featured-category">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-sm-6">
              <div className="featured-category-content">
                <h4>
                  {i18n.language == "en"
                    ? homeObj?.featured_section_heading_en
                    : homeObj?.featured_section_heading_ar}
                </h4>
                <h3>
                  {i18n.language == "en"
                    ? homeObj?.featured_section_title_en
                    : homeObj?.featured_section_title_ar}
                </h3>
                <p>
                  {i18n.language == "en"
                    ? homeObj?.featured_section_content_en
                    : homeObj?.featured_section_content_ar}{" "}
                </p>
                <Link
                  to={`/${homeObj?.featured_section_category_name_en.toLowerCase()}`}
                  className="btn btn-link p-0 arrow-animation"
                >
                  {t("readMore")} <span className="arrow"></span>
                </Link>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="featured-category-image">
                <div className="featured-text">
                  <span>
                    {i18n.language == "en"
                      ? homeObj?.featured_section_text1_en
                      : homeObj?.featured_section_text1_ar}{" "}
                  </span>
                  <span>
                    {i18n.language == "en"
                      ? homeObj?.featured_section_text2_en
                      : homeObj?.featured_section_text2_ar}{" "}
                  </span>
                  <span>
                    {i18n.language == "en"
                      ? homeObj?.featured_section_text3_en
                      : homeObj?.featured_section_text3_ar}{" "}
                  </span>
                </div>
                <img
                  src={homeObj?.featured_section_image}
                  className="img-fluid"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Featured Category */}

      {/* Instagram Feed */}
      <section className="section-instagram">
        <Link to={common?.instagram_url} target="_blank">
          <img
            src={homeObj?.instagram_feed_image}
            className="img-fluid"
            alt=""
          />
        </Link>
      </section>
      {/* Instagram Feed */}
    </>
  );
};

export default Home;
