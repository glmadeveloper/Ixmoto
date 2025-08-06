import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { getTermsConditionData } from "../../store/slices/termsConditionsSlice";
import HelmetBase from "../../components/Helmet";

const TermsConditions = () => {
  const { i18n, t } = useTranslation("global");

  const dispatch = useDispatch();

  const { termsConditionObj } = useSelector(state => state.termsConditionStore);

  useEffect(() => {
    dispatch(getTermsConditionData());
  }, [dispatch]);

  window.scrollTo(0, 0);
  return (
    <>
      <HelmetBase
        name={termsConditionObj?.name_en}
        title={termsConditionObj?.meta_title}
        description={termsConditionObj?.meta_description}
      />
      {/*<!-- Page Heading -->*/}
      <section className="section-page-heading">
        <div className="page-heading-watermark">
          {i18n.language == "en"
            ? termsConditionObj?.name_en
            : termsConditionObj?.name_ar}
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-12">
              <div className="page-title">
                <h5>
                  {" "}
                  {i18n.language == "en"
                    ? termsConditionObj?.heading_en
                    : termsConditionObj?.heading_ar}
                </h5>
                <h1>
                  {i18n.language == "en"
                    ? termsConditionObj?.name_en
                    : termsConditionObj?.name_ar}
                </h1>

                <h4>
                  {" "}
                  {i18n.language == "en"
                    ? termsConditionObj?.heading_en
                    : termsConditionObj?.heading_ar}
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Page Heading --> */}

      {/* <!-- CMS Content --> */}
      <section className="section-cms">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <p>
                {i18n.language == "en"
                  ? termsConditionObj?.content_en
                  : termsConditionObj?.content_ar}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- CMS Content --> */}
    </>
  );
};

export default TermsConditions;
