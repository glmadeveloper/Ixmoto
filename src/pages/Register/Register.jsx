import React, { useEffect } from "react";
import { Form } from "react-bootstrap";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  registerPage,
  registerUser,
} from "../../store/slices/registerUserSlice";
import HelmetBase from "../../components/Helmet";
import { dropdownToggle } from "../../store/slices/commonSlice";

const emailRegex =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

const Register = () => {
  const { i18n, t } = useTranslation("global");

  const { registerPageObj } = useSelector(state => state.registerStore);

  const dispatch = useDispatch();

  const formValidations = Yup.object({
    fullName: Yup.string().trim().required(t("fullNamerequired")),

    email: Yup.string()
      .email(t("enteravalidemail"))
      .matches(emailRegex, t("emailnotallowed"))
      .trim()
      .required(t("pleaseenteryouremail"))
      .max(35),
    mobileNumber: Yup.string()
      .required(t("mobilenumberisRequired"))
      .trim()
      .matches(phoneRegExp, t("phonenumberisnotvalid"))
      .min(9, t("adddigitmobilenumber"))
      .max(12, t("adddigitmobilenumber1")),
    password: Yup.string()
      .trim()
      .required(t("passwordisrequired"))
      .min(8, t("minimumCharactersRequired")),
    confirmPassword: Yup.string()
      .required(t("confirmPasswordrequired"))
      .oneOf([Yup.ref("password"), null], t("passwordsmustmatch")),
    apartmentNumber: Yup.string()
      .trim()
      .required(t("apartmentNumberisrequired")),
    buildingName: Yup.string().trim().required(t("buildingNameisrequired")),
    streetName: Yup.string().trim().required(t("streetNameisrequired")),
    area: Yup.string().trim().required(t("areaisrequired")),
    termsAndConditions: Yup.boolean().oneOf(
      [true],
      t("youmustacceptthetermsandconditions")
    ),
  });

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      mobileNumber: "",
      password: "",
      confirmPassword: "",
      apartmentNumber: "",
      buildingName: "",
      streetName: "",
      area: "",
      termsAndConditions: false,
    },
    validationSchema: formValidations,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      // try {}catch(err){
      //   console.log(err);
      // }
      let formData = new FormData();

      formData.append("email", values.email);
      formData.append("password", values.password);
      formData.append("name", values.fullName);
      formData.append("phone_number", values.mobileNumber);
      formData.append("apartment_number", values.apartmentNumber);
      formData.append("building_name", values.buildingName);
      formData.append("street_name", values.streetName);
      formData.append("area", values.area);

      await dispatch(registerUser(formData));

      setSubmitting(false);
      resetForm();
    },
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(registerPage());
  }, []);

  return (
    <>
      <HelmetBase
        title={registerPageObj?.meta_title}
        name={registerPageObj?.name_en}
        description={registerPageObj?.meta_description}
      />
      {/* <!-- Page Heading --> */}
      <section className="section-page-heading">
        <div className="page-heading-watermark">
          {i18n.language == "en"
            ? registerPageObj?.name_en
            : registerPageObj?.name_ar}
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-12">
              <div className="page-title">
                <h5>
                  {i18n.language == "en"
                    ? registerPageObj?.heading_en
                    : registerPageObj?.heading_ar}
                </h5>
                <h1>
                  {i18n.language == "en"
                    ? registerPageObj?.name_en
                    : registerPageObj?.name_ar}
                </h1>
                {/* <h4>
                  Amet, consectetuer adipiscing elit, sed diam nonummy nibh
                  euismod tincidunt ut laoreet dolore magna{" "}
                </h4> */}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Page Heading --> */}

      {/* <!-- Contact Form --> */}
      <section className="section-registration">
        <div className="container-fluid">
          <Form onSubmit={formik.handleSubmit}>
            <div className="row">
              <div className="col-sm-12">
                <h3>{t("personalInformation")}*</h3>
                <div className="row">
                  <div className="col-sm-4">
                    <div className="form-group">
                      <label>{t("fullName")}*</label>
                      <input
                        type="text"
                        className="form-control"
                        name="fullName"
                        value={formik.values.fullName}
                        onChange={formik.handleChange}
                      />
                      {formik.touched.fullName && formik.errors.fullName && (
                        <div className="text-danger">
                          {formik.errors.fullName}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-sm-4">
                    <div className="form-group">
                      <label>{t("email")}*</label>
                      <input
                        type="text"
                        className="form-control"
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                      />
                      {formik.touched.email && formik.errors.email && (
                        <div className="text-danger">{formik.errors.email}</div>
                      )}
                    </div>
                  </div>
                  <div className="col-sm-4">
                    <div className="form-group">
                      <label>{t("mobileNumber")}*</label>
                      <input
                        type="phone"
                        className="form-control"
                        name="mobileNumber"
                        value={formik.values.mobileNumber}
                        onChange={formik.handleChange}
                      />
                      {formik.touched.mobileNumber &&
                        formik.errors.mobileNumber && (
                          <div className="text-danger">
                            {formik.errors.mobileNumber}
                          </div>
                        )}
                    </div>
                  </div>
                  <div className="col-sm-4">
                    <div className="form-group">
                      <label>{t("password")}*</label>
                      <input
                        type="password"
                        className="form-control"
                        name="password"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                      />
                      {formik.touched.password && formik.errors.password && (
                        <div className="text-danger">
                          {formik.errors.password}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-sm-4">
                    <div className="form-group">
                      <label>{t("passwordConfirmation")}*</label>
                      <input
                        type="password"
                        className="form-control"
                        name="confirmPassword"
                        value={formik.values.confirmPassword}
                        onChange={formik.handleChange}
                      />
                      {formik.touched.confirmPassword &&
                        formik.errors.confirmPassword && (
                          <div className="text-danger">
                            {formik.errors.confirmPassword}
                          </div>
                        )}
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label>
                    <input
                      type="checkbox"
                      name="termsAndConditions"
                      value={formik.values.termsAndConditions}
                      onChange={formik.handleChange}
                    />{" "}
                    {t("tandc")}
                  </label>
                  {formik.touched.termsAndConditions &&
                    formik.errors.termsAndConditions && (
                      <div className="text-danger">
                        {formik.errors.termsAndConditions}
                      </div>
                    )}
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-sm-12">
                <h3>{t("address")}</h3>
                <div className="row">
                  <div className="col-sm-4">
                    <div className="form-group">
                      <label>{t("apartmentnumber")}</label>
                      <input
                        type="text"
                        className="form-control"
                        name="apartmentNumber"
                        value={formik.values.apartmentNumber}
                        onChange={formik.handleChange}
                      />
                      {formik.touched.apartmentNumber &&
                        formik.errors.apartmentNumber && (
                          <div className="text-danger">
                            {formik.errors.apartmentNumber}
                          </div>
                        )}
                    </div>
                  </div>
                  <div className="col-sm-4">
                    <div className="form-group">
                      <label>{t("buildingName")}</label>
                      <input
                        type="text"
                        className="form-control"
                        name="buildingName"
                        value={formik.values.buildingName}
                        onChange={formik.handleChange}
                      />
                      {formik.touched.buildingName &&
                        formik.errors.buildingName && (
                          <div className="text-danger">
                            {formik.errors.buildingName}
                          </div>
                        )}
                    </div>
                  </div>
                  <div className="col-sm-4">
                    <div className="form-group">
                      <label>{t("streetName")}</label>
                      <input
                        type="text"
                        className="form-control"
                        name="streetName"
                        value={formik.values.streetName}
                        onChange={formik.handleChange}
                      />
                      {formik.touched.streetName &&
                        formik.errors.streetName && (
                          <div className="text-danger">
                            {formik.errors.streetName}
                          </div>
                        )}
                    </div>
                  </div>
                  <div className="col-sm-4">
                    <div className="form-group">
                      <label>{t("area")}</label>
                      <input
                        type="text"
                        className="form-control"
                        name="area"
                        value={formik.values.area}
                        onChange={formik.handleChange}
                      />
                      {formik.touched.area && formik.errors.area && (
                        <div className="text-danger">{formik.errors.area}</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <button
                    className="btn btn-primary arrow-animation"
                    type="submit"
                  >
                    {t("registerNow")} <span class="arrow"></span>
                  </button>
                </div>
              </div>
            </div>
          </Form>
        </div>
      </section>
      {/* <!-- Contact Form --> */}
    </>
  );
};

export default Register;
