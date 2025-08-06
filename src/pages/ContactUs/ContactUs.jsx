import React, { useEffect } from "react";
import { Form } from "react-bootstrap";
import { useFormik } from "formik";
import map from "../../assets/images/map.png";
import banner from "../../assets/images/banner.png";
// import Swal from "sweetalert2";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  addContact,
  getContactUsData,
} from "../../store/slices/contactUsSlice";
import { Link } from "react-router-dom";
import HelmetBase from "../../components/Helmet";

const emailRegex =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

const ContactUs = () => {
  const { i18n, t } = useTranslation("global");

  const formValidations = Yup.object({
    firstName: Yup.string().trim().required(t("firstNameisrequired")),
    lastName: Yup.string().trim().required(t("lastNameisrequired")),
    email: Yup.string()
      .email(t("enteravalidemail"))
      .matches(emailRegex, t("emailnotallowed"))
      .trim()
      .required(t("pleaseenteryouremail"))
      .max(35),
    phone: Yup.string()
      .required(t("mobilenumberisRequired"))
      .trim()
      .matches(phoneRegExp, t("phonenumberisnotvalid"))
      .min(9, t("adddigitmobilenumber"))
      .max(12, t("adddigitmobilenumber1")),
    message: Yup.string().trim().required(t("messageisrequired")),
  });

  const dispatch = useDispatch();

  const { contactusObj } = useSelector(state => state.contactUsStore);
  const { common } = useSelector(state => state.commonStore);

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(getContactUsData());
  }, [dispatch]);

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    },
    validationSchema: formValidations,
    onSubmit: (values, { setSubmitting, resetForm }) => {
      //   onSaveClick();

      let formdata = new FormData();

      formdata.append("first_name", values.firstName);
      formdata.append("last_name", values.lastName);
      formdata.append("email", values.email);
      formdata.append("phone_number", values.phone);
      formdata.append("message", values.message);

      dispatch(addContact(formdata));

      setSubmitting(false);
      resetForm();
    },
  });

  return (
    <>
      <HelmetBase
        name={contactusObj?.name_en}
        title={contactusObj?.meta_title}
        description={contactusObj?.meta_description}
      />
      {/* <!-- Page Heading --> */}
      <section className="section-page-heading">
        <div className="page-heading-watermark">
          {i18n.language == "en"
            ? contactusObj?.name_en
            : contactusObj?.name_ar}
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-12">
              <div className="page-title">
                <h5>
                  {i18n.language == "en"
                    ? contactusObj?.heading_en
                    : contactusObj?.heading_ar}
                </h5>
                <h1>
                  {i18n.language == "en"
                    ? contactusObj?.name_en
                    : contactusObj?.name_ar}
                </h1>
                <h4>
                  {i18n.language == "en"
                    ? contactusObj?.content_en
                    : contactusObj?.content_ar}{" "}
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Page Heading --> */}

      {/* <!-- Contact information --> */}
      <section className="section-contactinfo">
        <div className="container">
          <div className="row">
            <div className="col-sm-5">
              <div className="contactinfo-box">
                <div className="contact-title">
                  <h3>UAE</h3>
                  <div className="social-links">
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
                </div>
                <p>{common?.uae_address}</p>
                <div className="contact-meta">
                  <a href={`tel:${common?.uae_phone_number_1}`}>
                    +{common?.uae_phone_number_1}
                  </a>
                  <a href={`tel:${common?.uae_phone_number_2}`}>
                    +{common?.uae_phone_number_2}
                  </a>
                  <a href={`mailto:${common?.uae_email}`}>
                    {common?.uae_email}
                  </a>
                </div>
              </div>
              <div className="mapbox">
                <img src={map} className="img-fluid" alt="" />
              </div>
            </div>
            <div className="col-sm-5 ms-auto">
              <div className="contactinfo-box">
                <div className="contact-title">
                  <h3>KSA</h3>
                  <div className="social-links">
                    <Link to={common?.ksa_instagram} target="_blank">
                      <i className="fa-brands fa-instagram"></i>
                    </Link>
                    <Link to={common?.ksa_facebook} target="_blank">
                      <i className="fa-brands fa-facebook-f"></i>
                    </Link>
                    <Link to={common?.ksa_vimeo} target="_blank">
                      <i className="fa-brands fa-youtube"></i>
                    </Link>
                  </div>
                </div>
                <p>{common?.ksa_address}</p>
                <div className="contact-meta">
                  <a href={`tel:${common?.ksa_phone_number_1}`}>
                    +{common?.ksa_phone_number_1}
                  </a>
                  <a href={`tel:${common?.ksa_phone_number_2}`}>
                    +{common?.ksa_phone_number_2}
                  </a>
                  <a href={`mailto:${common?.ksa_email}`}>
                    {common?.ksa_email}
                  </a>
                </div>
              </div>
              <div className="mapbox">
                <img src={map} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Contact information --> */}

      {/* <!-- Contact Form --> */}
      <section className="section-contactform">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="title text-light mb-5">
                <h2 className="text-uppercase">
                  {i18n.language == "en"
                    ? contactusObj?.product_section_titile_en
                    : contactusObj?.product_section_titile_ar}
                </h2>
                <h4>
                  {i18n.language == "en"
                    ? contactusObj?.product_section_content_en
                    : contactusObj?.product_section_content_ar}
                </h4>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-sm-12">
              <Form onSubmit={formik.handleSubmit}>
                <div className="contact-form">
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="form-group">
                        <input
                          type="text"
                          name="firstName"
                          className="form-control"
                          placeholder={t("firstName")}
                          onChange={formik.handleChange}
                          value={formik.values.firstName}
                        />
                        {formik.touched.firstName &&
                          formik.errors.firstName && (
                            <div className="errorAll">
                              {formik.errors.firstName}
                            </div>
                          )}
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-group">
                        <input
                          type="text"
                          name="lastName"
                          className="form-control"
                          placeholder={t("lastName")}
                          onChange={formik.handleChange}
                          value={formik.values.lastName}
                        />
                        {formik.touched.lastName && formik.errors.lastName && (
                          <div className="errorAll">
                            {formik.errors.lastName}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-group">
                        <input
                          type="text"
                          name="email"
                          className="form-control"
                          placeholder={t("email")}
                          onChange={formik.handleChange}
                          value={formik.values.email}
                        />
                        {formik.touched.email && formik.errors.email && (
                          <div className="errorAll">{formik.errors.email}</div>
                        )}
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-group">
                        <input
                          type="phone"
                          name="phone"
                          className="form-control"
                          placeholder={t("phone")}
                          onChange={formik.handleChange}
                          value={formik.values.phone}
                        />
                        {formik.touched.phone && formik.errors.phone && (
                          <div className="errorAll">{formik.errors.phone}</div>
                        )}
                      </div>
                    </div>
                    <div className="col-sm-12">
                      <div className="form-group">
                        <textarea
                          className="form-control"
                          name="message"
                          placeholder={t("message")}
                          onChange={formik.handleChange}
                          value={formik.values.message}
                        ></textarea>
                        {formik.touched.message && formik.errors.message && (
                          <div className="errorAll">
                            {formik.errors.message}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="col-sm-12">
                      <div className="text-end">
                        <button
                          className="btn btn-outline-light arrow-animation"
                          type="submit"
                        >
                          {t("submit")} <span class="arrow"></span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Form>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Contact Form --> */}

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

export default ContactUs;
