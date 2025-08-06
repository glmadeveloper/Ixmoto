import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { getPrivacyPolicyData } from "../../store/slices/privacyPolicySlice";
import HelmetBase from "../../components/Helmet";

const PrivacyPolicy = () => {
  const { i18n, t } = useTranslation("global");

  const dispatch = useDispatch();

  const { privacyPolicyObj } = useSelector(state => state.privacyPolicyStore);

  useEffect(() => {
    dispatch(getPrivacyPolicyData());
  }, [dispatch]);

  window.scrollTo(0, 0);
  return (
    <>
      <HelmetBase
        name={privacyPolicyObj?.name_en}
        title={privacyPolicyObj?.meta_title}
        description={privacyPolicyObj?.meta_description}
      />
      {/* <!-- Page Heading --> */}
      <section className="section-page-heading">
        <div className="page-heading-watermark">
          {i18n.language == "en"
            ? privacyPolicyObj?.name_en
            : privacyPolicyObj?.name_ar}
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-12">
              <div className="page-title">
                <h5>
                  {i18n.language == "en"
                    ? privacyPolicyObj?.heading_en
                    : privacyPolicyObj?.heading_ar}
                </h5>
                <h1>
                  {i18n.language == "en"
                    ? privacyPolicyObj?.name_en
                    : privacyPolicyObj?.name_ar}
                </h1>
                <h4>
                  {i18n.language == "en"
                    ? privacyPolicyObj?.heading_en
                    : privacyPolicyObj?.heading_ar}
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
                  ? privacyPolicyObj?.content_en
                  : privacyPolicyObj?.content_ar}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- CMS Content --> */}
    </>
  );
};

export default PrivacyPolicy;
