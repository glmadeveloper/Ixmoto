import React, { useEffect, useState } from "react";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import arrowWhite from "../../assets/images/arrow.svg";
import {
  getProductPage,
  getProducts,
  handleFavorite,
} from "../../store/slices/productSlice";
import StarsRating from "react-star-rate";
import { Link, useLocation } from "react-router-dom";
import Loading from "../../components/Loading";
import HelmetBase from "../../components/Helmet";
import { dropdownToggle } from "../../store/slices/commonSlice";
import { addUserWishlist } from "../../store/slices/userSlice";
import { RWebShare } from "react-web-share";
import { Dropdown, Pagination } from "react-bootstrap";
const Products = ({ id }) => {
  const { i18n, t } = useTranslation("global");

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const brandValue = queryParams.get("brand");

  const token = localStorage.getItem("token");

  const dispatch = useDispatch();

  // const [activeIndex, setActiveIndex] = useState("size");
  // const [isActive, setIsActive] = useState(true);
  const [offshow, setShowOffcanvas] = useState(false);
  const [activeSize, setActiveSize] = useState(true);
  const [activeColor, setActiveColor] = useState(true);
  const [activeRating, setActiveRating] = useState(true);
  const [activePrice, setActivePrice] = useState(true);
  const [activeGender, setActiveGender] = useState(true);
  const [activeMaterial, setActiveMaterial] = useState(true);
  const [activeHelmetType, setActiveHelmetType] = useState(true);

  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [price, setPrice] = useState([0, 2000]);
  const [gender, setGender] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [sort, setSort] = useState("");
  const [brands, setBrands] = useState([]);
  const [helmetTypes, setHelmetTypes] = useState([]);

  const [activePage, setActivePage] = useState(1);

  const { common } = useSelector(state => state.commonStore);
  const { products, loading, productPageObj, total_records, total_pages } =
    useSelector(state => state.productStore);

  const category = common?.category?.find(cate => {
    return cate.id === id;
  });

  let items = [];
  for (let number = 1; number <= total_pages; number++) {
    items.push(
      <Pagination.Item
        key={number}
        active={number === activePage}
        onClick={() => setActivePage(number)}
      >
        {number}
      </Pagination.Item>
    );
  }

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(getProductPage());
    if (brandValue) {
      dispatch(
        getProducts({ id, params: `page=${activePage}`, brand_id: brandValue })
      );
    } else {
      dispatch(getProducts({ id, params: `page=${activePage}` }));
    }
  }, [id, brandValue]);

  const handleSizeCheckbox = e => {
    const { value, checked } = e.target;
    if (checked) {
      setSizes(prevSizes => [...prevSizes, value]);
    } else {
      setSizes(prevSizes => prevSizes.filter(size => size !== value));
    }
    setShowOffcanvas(false);
  };

  const handleColorCheckbox = e => {
    const { value, checked } = e.target;
    if (checked) {
      setColors(prevColors => [...prevColors, value]);
    } else {
      setColors(prevColors => prevColors.filter(color => color !== value));
    }
    setShowOffcanvas(false);
  };

  const handleMaterialCheckbox = e => {
    const { value, checked } = e.target;
    if (checked) {
      setMaterials(prevMaterial => [...prevMaterial, value]);
    } else {
      setMaterials(prevMaterial => prevMaterial.filter(mate => mate !== value));
    }
    setShowOffcanvas(false);
  };

  const handleGenderChange = e => {
    const { value, checked } = e.target;
    if (checked) {
      setGender(prevGender => [...prevGender, value]);
    } else {
      setGender(prevGender => prevGender.filter(gender => gender !== value));
    }
    setShowOffcanvas(false);
  };

  const handleRatingsChange = e => {
    const { value, checked } = e.target;
    if (checked) {
      setRatings(prevRatings => [...prevRatings, value]);
    } else {
      setRatings(prevRatings => prevRatings.filter(rating => rating !== value));
    }
    setShowOffcanvas(false);
  };

  const handleBrandChange = brand => {
    if (brand == "") {
      setBrands([]);
    } else {
      if (brands.find(b => b == brand?.id)) {
        setBrands(prevBrands => [...prevBrands]);
      } else {
        setBrands(prevBrands => [...prevBrands, brand?.id]);
      }
    }
  };

  const handleHelmetTypesCheckbox = e => {
    const { value, checked } = e.target;
    if (checked) {
      setHelmetTypes(prevHelmetTypes => [...prevHelmetTypes, value]);
    } else {
      setHelmetTypes(prevHelmetTypes =>
        prevHelmetTypes.filter(mate => mate !== value)
      );
    }
    setShowOffcanvas(false);
  };

  const handlePriceChange = (e, i) => {
    const { value } = e.target;

    if (i == 0) {
      setPrice([value, price[1]]);
    } else {
      setPrice([price[0], value]);
    }
  };

  React.useMemo(async () => {
    if (
      sizes.length > 0 ||
      colors.length > 0 ||
      materials.length > 0 ||
      gender.length > 0 ||
      ratings.length > 0 ||
      brands.length > 0 ||
      helmetTypes.length > 0 ||
      price[0] > 0 ||
      price[1] > 0 ||
      sort
    ) {
      let sizeId = sizes.toString();
      let colorId = colors.toString();
      let materialId = materials.toString();
      let genderId = gender.toString();
      let ratingId = ratings.toString();
      let brandId = brands.toString();
      let helmetTypeId = helmetTypes.toString();
      let fromPrice = price[0] == 0 ? "" : price[0];
      let toPrice = price[1] == 0 ? "" : price[1];

      fromPrice = price[0] > 0 || price[1] > 0 ? price[0] : "";
      toPrice = price[0] > 0 || price[1] > 0 ? price[1] : "";

      dispatch(
        getProducts({
          id,
          params: `rating=${ratingId}&price_from=${fromPrice}&price_to=${toPrice}&size_id=${sizeId}&color_id=${colorId}&material_id=${materialId}&gender_id=${genderId}&brand_id=${brandId}&helmet_type_id=${helmetTypeId}&sort=${sort}&page=${activePage}`,
        })
      );
    } else {
      dispatch(getProducts({ id, params: `page=${activePage}` }));
    }
  }, [
    dispatch,
    sizes,
    colors,
    materials,
    gender,
    ratings,
    sort,
    brands,
    helmetTypes,
    price,
    activePage,
  ]);

  const favorite = (productId, favorite) => {
    let prdts;
    let formData = new FormData();

    if (token) {
      if (favorite === 1) {
        prdts = products?.map(item => {
          return item.id === productId ? { ...item, is_favorite: 0 } : item;
        });
        dispatch(handleFavorite(prdts));
        formData.append("product_id", productId);
        formData.append("status", 0);
      } else {
        prdts = products?.map(item => {
          return item.id === productId ? { ...item, is_favorite: 1 } : item;
        });
        formData.append("product_id", productId);
        formData.append("status", 1);

        dispatch(handleFavorite(prdts));
      }
      dispatch(addUserWishlist(formData));
    } else {
      dispatch(dropdownToggle());
      window.scrollTo(0, 0);
    }
  };

  const removeBrandItem = index => {
    setBrands(prev => brands.filter((s, i) => i !== index));
  };

  return (
    <>
      <HelmetBase
        title={productPageObj?.meta_title}
        name={productPageObj?.name_en}
        description={productPageObj?.meta_description}
      />
      {/* <!-- Page Heading --> */}
      <section className="section-page-heading">
        <div className="page-heading-watermark">
          {i18n.language == "en" ? category?.name_en : category?.name_ar}
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-12">
              <div className="page-title">
                <h5>
                  {i18n.language ? category?.heading_en : category?.heading_ar}
                </h5>
                <h1>
                  {i18n.language == "en"
                    ? category?.name_en
                    : category?.name_ar}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Page Heading --> */}

      {/* <!-- CMS Content --> */}
      <section className="section-products-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-4 col-xl-3">
              <div className="filter-bar">
                <button
                  className="button-filter"
                  type="button"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasExample"
                  aria-controls="offcanvasExample"
                  onClick={() => setShowOffcanvas(!offshow)}
                >
                  {t("filter")} <i className="fa-solid fa-sliders"></i>
                </button>
                <div
                  className={`offcanvas offcanvas-start ${
                    offshow ? "show" : ""
                  }`}
                  tabindex="-1"
                  id="offcanvasExample"
                  aria-labelledby="offcanvasExampleLabel"
                >
                  <div className="offcanvas-header">
                    <h5 className="offcanvas-title" id="offcanvasExampleLabel">
                      {t("filter")} {t("by")}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="offcanvas"
                      aria-label="Close"
                      onClick={() => setShowOffcanvas(!offshow)}
                    ></button>
                  </div>
                  <div className="accordion" id="productFilter">
                    <div className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle={`${activeSize ? "" : "collapse"}`}
                          data-bs-target="#size"
                          aria-expanded={`${activeSize ? "true" : "false"}`}
                          aria-controls="size"
                          onClick={() => {
                            setActiveSize(!activeSize);
                          }}
                        >
                          {t("size")}
                        </button>
                      </h2>
                      <div
                        id="size"
                        className={`accordion-collapse collapse ${
                          activeSize ? "show" : ""
                        }`}
                        data-bs-parent="#productFilter"
                      >
                        <div className="accordion-body">
                          <ul className="checkbox-selection">
                            {common?.sizes?.map((size, index) => {
                              return (
                                <li key={index}>
                                  <input
                                    type="checkbox"
                                    id={size.id}
                                    value={size.id}
                                    onChange={handleSizeCheckbox}
                                  />
                                  <label htmlFor={size.id}>
                                    {size.value} <span>({size.value})</span>
                                  </label>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle={`${activeColor ? "" : "collapse"}`}
                          data-bs-target="#color"
                          aria-controls="color"
                          aria-expanded={`${activeColor ? "true" : "false"}`}
                          onClick={() => {
                            setActiveColor(!activeColor);
                          }}
                        >
                          {t("color")}
                        </button>
                      </h2>
                      <div
                        id="color"
                        className={`accordion-collapse collapse ${
                          activeColor ? "show" : ""
                        }`}
                        data-bs-parent="#productFilter"
                      >
                        <div className="accordion-body">
                          <ul className="checkbox-selection">
                            {common?.colors?.map((color, index) => {
                              return (
                                <li key={index}>
                                  <input
                                    type="checkbox"
                                    id={color.value_en}
                                    value={color.id}
                                    onChange={handleColorCheckbox}
                                  />
                                  <label htmlFor={color.value_en}>
                                    {i18n.language == "en"
                                      ? color.value_en
                                      : color.value_ar}
                                    <span>({color.color_code})</span>
                                  </label>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle={`${activeRating ? "" : "collapse"}`}
                          data-bs-target="#rating"
                          aria-controls="rating"
                          aria-expanded={`${activeRating ? "true" : "false"}`}
                          onClick={() => {
                            setActiveRating(!activeRating);
                          }}
                        >
                          {t("rating")}
                        </button>
                      </h2>
                      <div
                        id="rating"
                        className={`accordion-collapse collapse ${
                          activeRating ? "show" : ""
                        }`}
                        data-bs-parent="#productFilter"
                      >
                        <div className="accordion-body">
                          <ul className="checkbox-selection">
                            <li>
                              <input
                                type="checkbox"
                                id="r1"
                                value={1}
                                onChange={handleRatingsChange}
                              />
                              <label htmlFor="r1">
                                <div className="filter-rating-star">
                                  <i className="fa-regular fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                </div>
                                <span>(25-150)</span>
                              </label>
                            </li>
                            <li>
                              <input
                                type="checkbox"
                                id="r2"
                                value={2}
                                onChange={handleRatingsChange}
                              />
                              <label htmlFor="r2">
                                <div className="filter-rating-star">
                                  <i className="fa-regular fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                </div>
                                <span>(25-150)</span>
                              </label>
                            </li>
                            <li>
                              <input
                                type="checkbox"
                                id="r3"
                                value={3}
                                onChange={handleRatingsChange}
                              />
                              <label htmlFor="r3">
                                <div className="filter-rating-star">
                                  <i className="fa-regular fa-star"></i>
                                  <i className="fa-regular fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                </div>
                                <span>(25-150)</span>
                              </label>
                            </li>
                            <li>
                              <input
                                type="checkbox"
                                id="r4"
                                value={4}
                                onChange={handleRatingsChange}
                              />
                              <label htmlFor="r4">
                                <div className="filter-rating-star">
                                  <i className="fa-regular fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                </div>
                                <span>(25-150)</span>
                              </label>
                            </li>
                            <li>
                              <input
                                type="checkbox"
                                id="r5"
                                value={5}
                                onChange={handleRatingsChange}
                              />
                              <label htmlFor="r5">
                                <div className="filter-rating-star">
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                  <i className="fa-solid fa-star"></i>
                                </div>
                                <span>(25-150)</span>
                              </label>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle={`${activePrice ? "" : "collapse"}`}
                          data-bs-target="#price"
                          aria-controls="price"
                          aria-expanded={`${activePrice ? "true" : "false"}`}
                          onClick={() => {
                            setActivePrice(!activePrice);
                          }}
                        >
                          {t("price")}
                        </button>
                      </h2>
                      <div
                        id="price"
                        className={`accordion-collapse collapse ${
                          activePrice ? "show" : ""
                        }`}
                        data-bs-parent="#productFilter"
                      >
                        <div className="accordion-body">
                          <div className="pricerange-filter">
                            {price?.map((p, i) => {
                              return (
                                <input
                                  className="price-value-input"
                                  type="number"
                                  min="0"
                                  max="2000"
                                  step={100}
                                  value={p}
                                  onChange={e => handlePriceChange(e, i)}
                                  key={i}
                                />
                              );
                            })}
                            <RangeSlider
                              className="mt-4 mb-3"
                              min={0}
                              max={2000}
                              value={price}
                              step={100}
                              onInput={setPrice}
                              // onThumbDragEnd={setPrice}
                            />
                            {/* <input
                          type="number"
                          min="100"
                          max="10000"
                          value={priceTo}
                          onChange={handlePriceToChange}
                        /> */}
                            {/* <input
                          type="range"
                          id="priceFrom"
                          name="priceFrom"
                          min="0"
                          max="10000"
                          onChange={handlePriceFromChange}
                        /> */}
                            {/* <input
                          type="range"
                          id="priceTo"
                          name="priceTo"
                          min="100"
                          max="10000"
                          onChange={handlePriceToChange}
                        /> */}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle={`${activeGender ? "" : "collapse"}`}
                          data-bs-target="#gender"
                          aria-controls="gender"
                          aria-expanded={`${activeGender ? "true" : "false"}`}
                          onClick={() => {
                            setActiveGender(!activeGender);
                          }}
                        >
                          {t("gender")}
                        </button>
                      </h2>
                      <div
                        id="gender"
                        className={`accordion-collapse collapse ${
                          activeGender ? "show" : ""
                        }`}
                        data-bs-parent="#productFilter"
                      >
                        <div className="accordion-body">
                          <ul className="checkbox-selection">
                            {common?.genders?.map((gender, index) => {
                              return (
                                <li key={index}>
                                  <input
                                    type="checkbox"
                                    id={gender.name_en}
                                    value={gender.id}
                                    onChange={handleGenderChange}
                                  />
                                  <label htmlFor={gender.name_en}>
                                    {i18n.language == "en"
                                      ? gender.name_en
                                      : gender.name_ar}
                                  </label>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle={`${activeMaterial ? "" : "collapse"}`}
                          data-bs-target="#material"
                          aria-controls="material"
                          aria-expanded={`${activeMaterial ? "true" : "false"}`}
                          onClick={() => {
                            setActiveMaterial(!activeMaterial);
                          }}
                        >
                          {t("material")}
                        </button>
                      </h2>
                      <div
                        id="material"
                        className={`accordion-collapse collapse ${
                          activeMaterial ? "show" : ""
                        }`}
                        data-bs-parent="#productFilter"
                      >
                        <div className="accordion-body">
                          <ul className="checkbox-selection">
                            {common?.materials?.map((m, index) => {
                              return (
                                <li key={index}>
                                  <input
                                    type="checkbox"
                                    id={m.name_en}
                                    value={m.id}
                                    onChange={handleMaterialCheckbox}
                                  />
                                  <label htmlFor={m.name_en}>
                                    {i18n.language == "en"
                                      ? m.name_en
                                      : m.name_ar}{" "}
                                    <span>(25-150)</span>
                                  </label>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {category.name_en == "Helmets" && (
                      <div className="accordion-item">
                        <h2 className="accordion-header">
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle={`${
                              activeHelmetType ? "" : "collapse"
                            }`}
                            data-bs-target="#helmetType"
                            aria-expanded={`${
                              activeHelmetType ? "true" : "false"
                            }`}
                            aria-controls="helmetType"
                            onClick={() => {
                              setActiveHelmetType(!activeHelmetType);
                            }}
                          >
                            {t("helmetType")}
                          </button>
                        </h2>
                        <div
                          id="helmetType"
                          className={`accordion-collapse collapse ${
                            activeHelmetType ? "show" : ""
                          }`}
                          data-bs-parent="#productFilter"
                        >
                          <div className="accordion-body">
                            <ul className="checkbox-selection">
                              {common?.helmet_types?.map((type, index) => {
                                return (
                                  <li key={index}>
                                    <input
                                      type="checkbox"
                                      id={type.name_en}
                                      value={type.id}
                                      onChange={handleHelmetTypesCheckbox}
                                    />
                                    <label htmlFor={type.name_en}>
                                      {i18n.language == "en"
                                        ? type.name_en
                                        : type.name_ar}
                                    </label>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-8 col-xl-9">
              <div className="products-wrapper">
                <div className="products-filter-bar">
                  {brands.length > 0 &&
                    brands?.map((brand, index) => {
                      return (
                        <div
                          // className="btn btn-dark me-3"
                          className="form-select cursor-pointer"
                          key={index}
                        >
                          {i18n.language == "en"
                            ? common?.brands.find(b => b.id == brand)?.name_en
                            : common?.brands?.find(b => b.id == brand)
                                .name_ar}{" "}
                          <span
                            className="text-danger mx-1"
                            onClick={() => removeBrandItem(index)}
                          >
                            {" "}
                            <i className="fa-solid fa-circle-xmark"></i>
                          </span>
                        </div>
                      );
                    })}
                  <Dropdown className="dropdown-all">
                    <Dropdown.Toggle className="btn-all" id="dropdown-basic">
                      {t("all")}
                    </Dropdown.Toggle>

                    <Dropdown.Menu>
                      <Dropdown.Item
                        style={{ color: "#fff" }}
                        onClick={() => handleBrandChange("")}
                      >
                        {t("all")}
                      </Dropdown.Item>
                      {common?.brands?.map((brand, index) => {
                        return (
                          <Dropdown.Item
                            onClick={() => handleBrandChange(brand)}
                            key={index}
                            style={{ color: "#fff" }}
                          >
                            {" "}
                            {i18n.language == "en"
                              ? brand?.name_en
                              : brand?.name_ar}
                          </Dropdown.Item>
                        );
                      })}
                    </Dropdown.Menu>
                  </Dropdown>
                  {/* <div className="col-sm-3">
                   <select
                     className="form-select"
                     id="brand"
                     onChange={handleBrandChange}
                   >
                     <option value="" selected>
                       {t("all")}
                     </option>
                     {common?.brands?.map((brand, index) => {
                       return (
                         <option value={brand?.id} key={index}>
                           {i18n.language == "en"
                             ? brand?.name_en
                             : brand?.name_ar}
                         </option>
                       );
                     })}
                   </select>
                 </div> */}

                  <select
                    className="sortby"
                    id="sortBy"
                    onChange={event => {
                      setSort(event.target.value);
                    }}
                    value={sort}
                  >
                    <option value="">{t("sortBy")}</option>
                    <option value="1">{t("az")}</option>
                    <option value="2">{t("za")}</option>
                    <option value="3">{t("prizeDownUp")}</option>
                    <option value="4">{t("prizeUpDown")}</option>
                    {/* <option value="5">{t("ratingDownUp")}</option> */}
                    <option value="6">{t("ratingUpDown")}</option>
                  </select>
                </div>
                <div className="products-listing">
                  <div className="row">
                    {loading ? (
                      <Loading />
                    ) : products?.length > 0 ? (
                      products?.map((product, index) => {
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
                                  src={product.image}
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
                                      {t("seeMore")}
                                      <span class="arrow"></span>
                                    </Link>
                                    <Link
                                      to={`/product-detail/${product.sku}`}
                                      className="btn btn-outline-light arrow-animation"
                                    >
                                      {t("addToCart")}
                                      <span class="arrow"></span>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                              <div className="product-content">
                                <div className="product-category-rating">
                                  <div className="product-category">
                                    {" "}
                                    {i18n.language == "en"
                                      ? product.category_name_en
                                      : product.category_name_ar}
                                  </div>
                                  <div className="product-rating">
                                    <StarsRating
                                      value={Number(product?.avg_rating)}
                                      disabled
                                    />
                                  </div>
                                </div>
                                <div className="product-title-price">
                                  <h3 className="product-title">
                                    <Link to={`/product-detail/${product.sku}`}>
                                      {i18n.language == "en"
                                        ? product?.name_en?.length > 15
                                          ? product?.name_en?.slice(0, 15) +
                                            ".."
                                          : product?.name_en
                                        : product?.name_ar?.length > 15
                                        ? product?.name_ar?.slice(0, 15) + ".."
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
                      })
                    ) : (
                      <h2 className="text-light">{t("noProductsFound")}</h2>
                    )}
                  </div>
                </div>
                <Pagination className="d-flex justify-content-center">
                  <Pagination.First
                    onClick={() => setActivePage(1)}
                    disabled={activePage == 1}
                  />
                  <Pagination.Prev
                    disabled={activePage == 1}
                    onClick={() => setActivePage(prev => prev - 1)}
                  />
                  {items}
                  <Pagination.Next
                    onClick={() => setActivePage(prev => prev + 1)}
                    disabled={activePage == total_pages}
                  />
                  <Pagination.Last
                    onClick={() => setActivePage(total_pages)}
                    disabled={activePage == total_pages}
                  />
                </Pagination>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- CMS Content --> */}
    </>
  );
};

export default Products;
