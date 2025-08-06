import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import avtar from "../../assets/images/avtar.png";
import { Link, useParams } from "react-router-dom";
import {
  addProductRating,
  addProductToWishlist,
  getProductDetailData,
  getProductDetailPage,
  handleRelatedFavorite,
} from "../../store/slices/productSlice";
import { useTranslation } from "react-i18next";
import StarsRating from "react-star-rate";
import ProductSwiper from "../../components/Swiper/ProductSwiper";
import {
  Form,
  Modal,
  OverlayTrigger,
  Tab,
  Tabs,
  Tooltip,
} from "react-bootstrap";
import { useFormik } from "formik";
import {
  addCartItem,
  addProduct,
  getUserCart,
} from "../../store/slices/guestCartSlice";
import * as Yup from "yup";
import HelmetBase from "../../components/Helmet";
import { addUserWishlist } from "../../store/slices/userSlice";
import { dropdownToggle } from "../../store/slices/commonSlice";
// Import Images
import iconCheckmark from "../../assets/images/iconCheckmark.png";
import arrowWhite from "../../assets/images/arrow.svg";
import Loading from "../../components/Loading";
import { RWebShare } from "react-web-share";
import productImg from "../../assets/images/product.png";
import Swal from "sweetalert2";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

// import required modules
import { Navigation, Autoplay } from "swiper/modules";

const ProductDetail = () => {
  const [addcartModal, addcartModalShow] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleCartClose = () => addcartModalShow(false);
  const addCartShow = () => {
    addcartModalShow(true);
  };
  const { i18n, t } = useTranslation("global");

  const formValidations = Yup.object({
    color: Yup.string().trim().required(t("colorisrequired")),
    size: Yup.string().trim().required(t("sizeisrequired")),
    quantity: Yup.number().required(t("quantityisrequired")),
  });

  const formValidationsRatings = Yup.object({
    rating: Yup.string().trim().required(t("ratingisrequired")),
    comment: Yup.string().trim().required(t("commentisrequired")),
  });

  const { sku } = useParams();

  const token = localStorage.getItem("token");

  const [key, setKey] = useState("description");

  const dispatch = useDispatch();

  const { common } = useSelector(state => state.commonStore);
  const { guestcart } = useSelector(state => state.guestCartStore);
  const { productObj, productDetailPageObj, loading, relatedProducts } =
    useSelector(state => state.productStore);

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(getProductDetailPage());
    dispatch(getProductDetailData(sku));
    formik.resetForm();
  }, [dispatch, sku]);

  const formik = useFormik({
    initialValues: {
      color: "",
      size: "",
      product_id: Number(productObj?.id),
      quantity: 1,
    },
    validationSchema: formValidations,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        if (!token && Number(values.quantity) <= productObj?.qty) {
          let findItem = guestcart?.find(item => item.id == productObj.id);
          if (findItem) {
            Swal.fire({
              position: "center",
              icon: "info",
              title: "Product is Already in Cart",
              showConfirmButton: false,
              timer: 3000,
            });
          } else {
            await dispatch(
              addProduct({
                ...productObj,
                quantity: Number(values.quantity),
                size: Number(values.size),
                color: Number(values.color),
              })
            );
            addCartShow();
          }
        } else if (token && Number(values.quantity) <= productObj?.qty) {
          let formData = new FormData();

          formData.append("product_id", productObj?.id);
          formData.append("size_id", values.size);
          formData.append("color_id", values.color);
          formData.append("qty", values.quantity);

          dispatch(addCartItem(formData));
          addCartShow();
        } else {
          Swal.fire({
            position: "center",
            icon: "warning",
            title: "You can't add more than the quantity available",
            showConfirmButton: false,
            timer: 4000,
          });
        }
        setSubmitting(false);
        resetForm();
      } catch (err) {
        console.log(err);
      }
    },
  });

  let filterImages = useMemo(() => {
    if (formik.values.color) {
      return productObj?.images.filter(
        img => img.color_id === Number(formik.values.color)
      );
    }
  }, [formik.values.color, sku]);

  const handleFavorite = (id, favorite) => {
    let formData = new FormData();
    let prd;
    if (token) {
      if (favorite === 1) {
        prd = { ...productObj, is_favorite: 0 };
        dispatch(addProductToWishlist(prd));
        formData.append("product_id", id);
        formData.append("status", 0);
      } else {
        prd = { ...productObj, is_favorite: 1 };
        dispatch(addProductToWishlist(prd));
        formData.append("product_id", id);
        formData.append("status", 1);
      }
      dispatch(addUserWishlist(formData));
    } else {
      dispatch(dropdownToggle());
      window.scrollTo(0, 0);
    }
  };

  const relatedFavorite = (productId, favorite) => {
    let prdts;
    let formData = new FormData();

    if (token) {
      if (favorite === 1) {
        prdts = relatedProducts?.map(item => {
          return item.id === productId ? { ...item, is_favorite: 0 } : item;
        });
        dispatch(handleRelatedFavorite(prdts));
        formData.append("product_id", productId);
        formData.append("status", 0);
      } else {
        prdts = relatedProducts?.map(item => {
          return item.id === productId ? { ...item, is_favorite: 1 } : item;
        });
        formData.append("product_id", productId);
        formData.append("status", 1);

        dispatch(handleRelatedFavorite(prdts));
      }
      dispatch(addUserWishlist(formData));
    } else {
      dispatch(dropdownToggle());
      window.scrollTo(0, 0);
    }
  };

  const [checkedTogetherProducts, setCheckedTogetherProducts] = useState([]);

  const onChangeTogetherProducts = (e, item) => {
    if (checkedTogetherProducts?.includes(item)) {
      setCheckedTogetherProducts(
        checkedTogetherProducts?.filter(i => i.id !== item.id)
      );
    } else {
      setCheckedTogetherProducts(prevState => [...prevState, item]);
    }
  };

  const frequentlyAddToCart = async () => {
    try {
      if (!token) {
        checkedTogetherProducts?.forEach(async (product, index) => {
          let findItem = guestcart?.find(item => item.id == product.id);
          if (findItem) {
            Swal.fire({
              position: "center",
              icon: "info",
              title: "Product is Already in Cart",
              showConfirmButton: false,
              timer: 3000,
            });
          } else {
            if (productObj.id == product.id) {
              await dispatch(
                addProduct({
                  ...product,
                  quantity: 1,
                  size_id: Number(productObj.sizes[0].id),
                  color_id: Number(productObj.colors[0].id),
                })
              );
            } else {
              await dispatch(
                addProduct({
                  ...product,
                  quantity: 1,
                })
              );
            }

            addCartShow();
          }
        });
      } else {
        checkedTogetherProducts?.forEach(async (product, index) => {
          let formData = new FormData();
          if (productObj.id == product.id) {
            formData.append("product_id", product.id);
            formData.append("size_id", Number(productObj.sizes[0].id));
            formData.append("color_id", Number(productObj.colors[0].id));
            formData.append("qty", 1);

            dispatch(addCartItem(formData));
          } else {
            formData.append("product_id", product.id);
            formData.append("size_id", product.size_id);
            formData.append("color_id", product.color_id);
            formData.append("qty", 1);
            dispatch(addCartItem(formData));
          }
        });
        addCartShow();
      }
    } catch (error) {
      console.log("ERROR", error);
    }
  };

  const commentChange = e => {
    const { value } = e.target;
    setComment(value);
  };

  const ratingSubmit = () => {
    let formdata = new FormData();
    alert('fdfdf');
    if (!token) {
      dispatch(dropdownToggle());
    } else {
      if (comment != "" && rating != 0) {
        formdata.append("product_id", productObj?.id);
        formdata.append("rating", rating);
        formdata.append("comment", comment);
        dispatch(addProductRating(formdata));
        setComment("");
        setRating(0);
      }
    }
  };

  let shareData = {
    url: `/product-detail/${productObj?.sku}`,
  };

  return (
    <>
      <HelmetBase
        title={productDetailPageObj?.meta_title}
        name={productDetailPageObj?.name_en}
        description={productDetailPageObj?.meta_description}
      />

      {/* <!-- Section Profile --> */}
      <section className="section-single-product">
        {loading ? (
          <Loading />
        ) : (
          <div className="container-fluid">
            <Form onSubmit={formik.handleSubmit}>
              <div className="row">
                <div className="col-sm-5">
                  <div className="product-gallery">
                    {" "}
                    <ProductSwiper
                      images={
                        formik.values.color ? filterImages : productObj?.images
                      }
                    />
                    {/* )} */}
                  </div>
                  <div className="product-add-car text-end">
                    <select
                      className="form-select"
                      name="quantity"
                      id="quantity"
                      onChange={formik.handleChange}
                      value={formik.values.quantity}
                    >
                      <option value={1}>1</option>
                      <option value={2}>2</option>
                      <option value={3}>3</option>
                      <option value={4}>4</option>
                      <option value={5}>5</option>
                    </select>
                    <button
                      className="btn btn-primary arrow-animation"
                      type="submit"
                    >
                      {t("addToCart")}
                      <span class="arrow arrow-black"></span>
                    </button>
                  </div>
                  {formik.touched.quantity && formik.errors.quantity && (
                    <div className="text-danger">{formik.errors.quantity}</div>
                  )}
                </div>
                <div className="col-sm-4">
                  <div className="single-product-details">
                    <div className="title text-white">
                      <h6 className="text-uppercase text-primary">
                        {i18n.language == "en"
                          ? productObj?.category_name_en
                          : productObj?.category_name_ar}
                      </h6>
                      <h2 className="text-uppercase">
                        {i18n.language == "en"
                          ? productObj?.name_en
                          : productObj?.name_ar}
                      </h2>
                    </div>
                    <div className="single-product-rating">
                      <StarsRating
                        value={Number(productObj?.avg_rating)}
                        disabled
                        classNamePrefix="product-rating"
                      />
                      <span>({productObj?.ratings?.length})</span>
                    </div>
                    <div className="product-meta">
                      <h4>{t("color")}</h4>
                      <ul className="radio-color-selection">
                        {productObj?.colors?.map((color, index) => {
                          return (
                            <OverlayTrigger
                              key={index}
                              placement="top"
                              overlay={
                                <Tooltip id={`tooltip-${color.id}`}>
                                  {color.color_en}
                                </Tooltip>
                              }
                            >
                              <li key={index}>
                                <input
                                  type="radio"
                                  name="color"
                                  id={`color-${color.id}`}
                                  value={color.id}
                                  onChange={e => {
                                    formik.setFieldValue(
                                      "color",
                                      e.currentTarget.value
                                    );
                                  }}
                                  checked={
                                    Number(formik.values.color) == color.id
                                  }
                                />
                                <label htmlFor={`color-${color.id}`}>
                                  <img
                                    src={color.image}
                                    className="img-fluid"
                                    alt={color.color_en}
                                  />
                                </label>
                              </li>
                            </OverlayTrigger>
                          );
                        })}
                      </ul>
                      {formik.touched.color && formik.errors.color && (
                        <div className="text-danger">{formik.errors.color}</div>
                      )}
                    </div>
                    <div className="product-meta">
                      <h4>{t("size")}</h4>
                      <ul className="checkbox-size-selection">
                        {productObj?.sizes?.map((s, index) => {
                          return (
                            <li key={index}>
                              <input
                                type="radio"
                                id={`size-${s.id}`}
                                value={s.id}
                                name="size"
                                onChange={e => {
                                  formik.setFieldValue(
                                    "size",
                                    e.currentTarget.value
                                  );
                                }}
                                checked={Number(formik.values.size) == s.id}
                              />
                              <label htmlFor={`size-${s.id}`}>{s.size}</label>
                            </li>
                          );
                        })}
                      </ul>
                      {formik.touched.size && formik.errors.size && (
                        <div className="text-danger">{formik.errors.size}</div>
                      )}
                    </div>
                    <div className="single-product-price">
                      <div className="new_price">
                        AED {productObj?.selling_price}
                        <span>{t("inclusiveOfVat")}</span>
                      </div>
                      {Number(productObj?.regular_price) !=
                      Number(productObj?.selling_price) ? (
                        <ul className="old_price">
                          <li>
                            <span>{t("was")} : </span>
                            <div className="strike-out">
                              AED {productObj?.regular_price}
                            </div>
                          </li>
                          <li>
                            <span>{t("saving")} : </span>
                            <div className="discounted-price">
                              AED {productObj?.saving_price}
                            </div>
                            <div className="discount-off">
                              {productObj?.saving_percentage}%{t("off")}
                            </div>
                          </li>
                        </ul>
                      ) : (
                        <></>
                      )}
                    </div>
                    <div className="single-product-options">
                      <button
                        type="button"
                        className="product-wishlist"
                        onClick={() =>
                          handleFavorite(
                            productObj?.id,
                            productObj?.is_favorite
                          )
                        }
                      >
                        <i
                          className={
                            productObj?.is_favorite == 1
                              ? "fa-solid fa-heart"
                              : "fa-regular fa-heart"
                          }
                        ></i>
                      </button>
                      <RWebShare data={shareData}>
                        <button type="button" className="product-share">
                          <i className="fa-solid fa-share-nodes"></i>
                        </button>
                      </RWebShare>
                    </div>
                  </div>
                </div>
                <div className="col-sm-3">
                  <div className="delivery-notes">
                    <h5>{t("deliveryNotes")}:</h5>
                    <ul>
                      {common?.delivery_notes?.map((dn, index) => {
                        return (
                          <li key={index}>
                            <span>
                              {i18n.language == "en"
                                ? dn?.name_en
                                : dn?.name_ar}
                            </span>
                            {i18n.language == "en"
                              ? dn?.description_en
                              : dn?.description_ar}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-sm-12">
                  <div className="product-tabs">
                    <Tabs
                      id="controlled-tab-example"
                      activeKey={key}
                      onSelect={k => setKey(k)}
                      className="justify-content-around"
                    >
                      <Tab eventKey="description" title={t("description")}>
                        {i18n.language == "en"
                          ? productObj?.description_en
                          : productObj?.description_ar}
                      </Tab>
                      <Tab eventKey="rating" title={t("rating")}>
                        <div>
                          <ul>
                            {productObj?.ratings?.map((rate, index) => {
                              return (
                                <li style={{ listStyle: "none" }} key={index}>
                                  <div className="row">
                                    <div className="col-md-12">
                                      <h5>{rate.name}</h5>
                                      <div className="rating-star">
                                        <StarsRating
                                          value={Number(rate.rating)}
                                          disabled
                                        />
                                      </div>
                                      <p>{rate.comment}</p>
                                      <br />
                                    </div>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                        <div className="write-review">
                          <div className="form-group">
                            <label>{t("rating")}</label>
                            <div className="rating-star">
                              <StarsRating
                                value={rating}
                                onChange={e => {
                                  setRating(e);
                                }}
                              />
                            </div>
                          </div>
                          <div className="form-group">
                            <label>{t("message")}</label>
                            <textarea
                              rows={5}
                              name="comment"
                              className="form-control"
                              placeholder="Enter message..."
                              onChange={e => {
                                commentChange(e);
                              }}
                            ></textarea>
                          </div>
                          <button
                            type="button"
                            onClick={() => ratingSubmit()}
                            className="btn btn-primary"
                          >
                            {t("submit")}
                          </button>
                        </div>
                      </Tab>
                      <Tab eventKey="size-chart" title={t("sizeChart")}>
                        <div
                          dangerouslySetInnerHTML={{
                            __html:
                              i18n.language == "en"
                                ? productObj?.size_chat_en
                                : productObj?.size_chat_ar,
                          }}
                        ></div>
                      </Tab>
                      <Tab eventKey="video" title={t("video")}>
                        <iframe
                          className="w-100"
                          style={{ border: "0", minHeight: "400px" }}
                          loading="lazy"
                          src={productObj?.video}
                        ></iframe>
                      </Tab>
                    </Tabs>
                  </div>
                </div>
              </div>
            </Form>
          </div>
        )}
      </section>
      {/* <!-- Section Profile --> */}

      {productObj?.together_products.length > 0 && (
        <section className="section-bought-together">
          <div className="container">
            <div className="row">
              <div className="col-sm-12">
                <div className="title mb-4 text-white">
                  <h2 className="text-uppercase">
                    {t("frequentlyBoughtTogether")}
                  </h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-sm-12">
                <div className="product-group-items">
                  <ul className="product-group-item">
                    <li>
                      <input
                        type="checkbox"
                        id={productObj?.id}
                        value={productObj?.id}
                        checked={
                          checkedTogetherProducts?.find(
                            i => i?.id == productObj?.id
                          )?.id == productObj?.id
                        }
                        onChange={e => onChangeTogetherProducts(e, productObj)}
                      />
                      <label htmlFor={productObj?.id}>
                        <div className="product-group-item-image">
                          <img src={productObj?.image} alt="" />
                        </div>
                        <div className="product-group-item-price">
                          AED {productObj?.selling_price}
                        </div>
                        <h4>
                          {i18n.language == "en"
                            ? productObj?.name_en
                            : productObj?.name_ar}
                        </h4>
                      </label>
                    </li>
                    {productObj?.together_products?.map((item, index) => {
                      return (
                        <li key={index}>
                          <input
                            type="checkbox"
                            id={item.id}
                            value={item.id}
                            checked={
                              checkedTogetherProducts?.find(
                                i => i?.id == item?.id
                              )?.id == item?.id
                            }
                            onChange={e => onChangeTogetherProducts(e, item)}
                          />
                          <label htmlFor={item?.id}>
                            <div className="product-group-item-image">
                              <img src={item?.image} alt="" />
                            </div>
                            <div className="product-group-item-price">
                              AED {item?.selling_price}
                            </div>
                            <h4>
                              {i18n.language == "en"
                                ? item?.name_en?.length > 15
                                  ? item?.name_en?.slice(0, 15) + ".."
                                  : item?.name_en
                                : item?.name_ar?.length > 15
                                ? item?.name_ar?.slice(0, 15) + ".."
                                : item?.name_ar}
                            </h4>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="product-group-cart text-center">
                    <h6>
                      {t("buy")} {checkedTogetherProducts?.length}{" "}
                      {t("together")}
                    </h6>
                    <div className="product-group-price">
                      AED{" "}
                      {checkedTogetherProducts?.length > 0
                        ? checkedTogetherProducts
                            ?.reduce((prd, currentValue) => {
                              return (
                                Number(prd) + Number(currentValue.selling_price)
                              );
                            }, 0)
                            .toFixed(2)
                        : "0.00"}
                    </div>
                    <button
                      className="btn btn-primary arrow-animation"
                      type="button"
                      onClick={() => frequentlyAddToCart()}
                    >
                      {t("addToCart")} <span class="arrow arrow-black"></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* <!-- Section Wishlist --> */}
      <section className="section-wishlist">
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-12">
              <div className="title mb-4 text-white">
                <h6 className="text-uppercase text-primary">
                  {i18n.language == "en"
                    ? productDetailPageObj?.heading_en
                    : productDetailPageObj?.heading_ar}
                </h6>
                <h2 className="text-uppercase">{t("productsRelatedToThis")}</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-sm-12">
              {relatedProducts?.length > 0 ? (
                <Swiper
                  loop={true}
                  spaceBetween={50}
                  modules={[Navigation, Autoplay]}
                  slidesPerView={1}
                  dir={i18n.language == "en" ? "ltr" : "rtl"}
                  breakpoints={{
                    640: {
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                    768: {
                      slidesPerView: 3,
                      spaceBetween: 40,
                    },
                    1024: {
                      slidesPerView: 4,
                      spaceBetween: 50,
                    },
                  }}
                >
                  {relatedProducts?.map((rp, index) => {
                    let shareUrl = {
                      url: `/product-details/${rp.sku}`,
                    };
                    return (
                      <SwiperSlide key={index}>
                        <div className="prodcut-box">
                          <div className="product-image">
                            {rp?.tag == "1" ? (
                              <div className="tag"> {t("new")}</div>
                            ) : rp?.tag == "2" ? (
                              <div className="tag"> {t("sale")}</div>
                            ) : (
                              <></>
                            )}
                            <img
                              src={rp.image}
                              className="img-fluid product-thumbnail"
                              alt=""
                            />
                            <div className="product-image-overlay">
                              <button
                                className="product-wishlist"
                                onClick={() =>
                                  relatedFavorite(rp.id, rp.is_favorite)
                                }
                              >
                                <i
                                  className={
                                    rp.is_favorite == 1
                                      ? "fa-solid fa-heart"
                                      : "fa-regular fa-heart"
                                  }
                                ></i>
                              </button>
                              <RWebShare data={shareUrl}>
                                <button className="product-share">
                                  <i className="fa-solid fa-share-nodes"></i>
                                </button>
                              </RWebShare>
                              <div>
                                <Link
                                  to={`/product-detail/${rp.sku}`}
                                  className="btn btn-outline-light"
                                >
                                  {t("seeMore")} <img src={arrowWhite} alt="" />
                                </Link>
                                <Link
                                  to={`/product-detail/${rp.sku}`}
                                  className="btn btn-outline-light"
                                >
                                  {t("addToCart")}{" "}
                                  <img src={arrowWhite} alt="" />
                                </Link>
                              </div>
                            </div>
                          </div>
                          <div className="product-content">
                            <div className="product-category-rating">
                              <div className="product-category">
                                {i18n.language == "en"
                                  ? rp.category_name_en
                                  : rp.category_name_ar}
                              </div>
                              <StarsRating
                                value={Number(rp?.avg_rating)}
                                disabled
                                classNamePrefix="product-rating"
                              />
                            </div>
                            <div className="product-title-price">
                              <h3 className="product-title">
                                <Link to={`/product-detail/${rp.sku}`}>
                                  {i18n.language == "en"
                                    ? rp?.name_en?.length > 15
                                      ? rp?.name_en?.slice(0, 15) + ".."
                                      : rp?.name_en
                                    : rp?.name_ar?.length > 15
                                    ? rp?.name_ar?.slice(0, 15) + ".."
                                    : rp?.name_ar}
                                </Link>
                              </h3>
                              <div className="product-price">
                                {Number(rp?.regular_price) !=
                                Number(rp?.selling_price) ? (
                                  <>
                                    <div className="old-price">
                                      AED {rp?.regular_price}
                                    </div>
                                    AED {rp?.selling_price}
                                  </>
                                ) : (
                                  <> {rp?.selling_price}</>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              ) : (
                <h2 className="text-light">{t("noRelatedProductsFound")}</h2>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Section Wishlist --> */}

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

      {/* Add to Cart Modal */}
      <Modal
        show={addcartModal}
        onHide={handleCartClose}
        centered
        size="lg"
        className="modalAddcart"
      >
        <Modal.Body className="text-center">
          <div className="icon-checkmark">
            <img src={iconCheckmark} className="img-fluid" alt="" />
          </div>
          <h2>
            {i18n.language == "en" ? productObj?.name_en : productObj?.name_ar}
          </h2>
          <h4>{t("addedToCart")}</h4>
          <div className="cart-buttons-bar">
            <Link
              to={`/${productObj?.category_name_en.toLowerCase()}`}
              className="btn btn-outline-light mx-2"
            >
              {t("continueShopping")}{" "}
              <img src={arrowWhite} className="img-fluid" alt="" />
            </Link>
            <Link to="/cart" className="btn btn-outline-light mx-2">
              {t("viewCart")}{" "}
              <img src={arrowWhite} className="img-fluid" alt="" />
            </Link>
          </div>
        </Modal.Body>
      </Modal>
      {/* Add to Cart Modal */}
    </>
  );
};

export default ProductDetail;
