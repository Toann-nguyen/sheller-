import { motion } from "framer-motion"
import { useTranslation } from "react-i18next"
import { fadeIn } from "src/base/base-temp/fadeIn"

export const TermsOfUseScreen = () => {
    const [t, i18n, ready] = useTranslation('terms-of-use')
    return (<div className=" w-full flex flex-col">
        <div className=" py-5 bg-[#058C52] text-white font-medium text-2xl w-full text-center md:text-[44px] md:py-[44px]">
            <motion.div
                variants={fadeIn("up", 0.1)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}>
                {t("terms_of_use")}
            </motion.div>
        </div>
        <div className=" flex flex-col items-center">
            <div className=" w-full flex flex-col px-4 py-5 md:text-llg   max-w-[1216px] md:px-[70px] lg:px-4">
                <p>{t("concept_of_ores")}</p>
                <br />
                <p>{t("we_ready")}</p>
                <br />
                <p>{t("ores_edit_content")}</p>
                <br />
                <br />
                <span className=" font-bold">1. {t("definitions")}</span>
                <br />
                <p>- {t("flatform_ores")}</p>
                <br />
                <p>{t("customer_is")}</p>
                <br />
                <p>{t("service_ores")}</p>
                <br />
                <p>{t("account_using")}</p>
                <br />
                <br />
                <span className=" font-bold">2. {t("service_ores_customer")}</span>
                <br />
                <p>{t("step_register_ores")}</p>
                <p>{t("customer_responsibility")}</p>
                <p>{t("disput")}</p>
                <br />
                <br />
                <span className=" font-bold">3. {t("protect_your_privacy")}</span>
                <br />
                <p>{t("ores_full_security")}</p>
                <br />
                <p>{t("ores_committed")}</p>
                <br />
                <p>- {t("not_change")}</p>
                <p>- {t("inaccessible")}</p>
                <p>- {t("not_disclose_data")}:</p>
                <div className=" ml-5 md:ml-14 flex flex-col">
                    <p>{t("i1")}</p>
                    <p>{t("i2")}</p>
                    <p>{t("i3")}</p>
                </div>
                <p>{t("maybe_is")}</p>
                <br />
                <p>- {t("new_features")}</p>
                <p>- {t("customer_updates")}</p>
                <p>- {t("customer_engagement")}</p>
                <p>{t("ores_target_marketing")}</p>
                <br />
                <span className=" font-bold">4. {t("customer_data_responsibility")}</span>
                <br />
                <p>{t("customer_data_management")}</p>
                <br />
                <p>{t("customer_data_control")}</p>
                <br />
                <p>{t("customer_data_ownership")}</p>
                <br />
                <p>{t("customer_data_decisions")}</p>
                <br />
                <p>- {t("no_harm_content")}</p>
                <p>- {t("fraudulent_or_harmful_content")}</p>
                <p>- {t("privacy_infringement_or_discriminatory_content")}</p>
                <p>- {t("intellectual_property_infringement")}</p>
                <p>- {t("interference_with_Ores")}</p>
                <p>{t("data_access_disabling")}</p>
                <br />
                <p>{t("legal_responsibility")}</p>
                <br />
                <span className=" font-bold">5. {t("third_party_data_collection")}</span>
                <br />
                <p>{t("third_party_data_analytics")}</p>
                <br />
                <p>{t("third_party_platform_privacy")}</p>
                <br />
                <p>{t("third_party_platform_terms")}</p>
                <br />
                <span className=" font-bold">6. {t("data_recovery_support")}</span>
                <br />
                <p>{t("data_loss_recovery_policy")}</p>
                <br />
                <span className=" font-bold">7. {t("temporary_suspend_terminate_ores_usage")}</span>
                <br />
                <p>{t("agreement_duration")}</p>
                <p>{t("agreement_commencement_and_termination")}</p>
                <br />
                <p>{t("pending")}</p>
                <p>{t("suspended_usage")}</p>
                <br />
                <p>{t("payment_default")}</p>
                <p>{t("platform_misuse")}</p>
                <p>{t("termination_cases")}</p>
                <p>- {t("payment_termination")}</p>
                <p>- {t("court_agency_compliance")}</p>
                <p>- {t("mutual_termination")}</p>
                <p>- {t("non_refundable_termination")}</p>
                <br />
                <span className=" font-bold">8. {t("warranty_and_liability_limits")}</span>
                <br />
                <p>{t("disclaimer_of_warranty")}</p>
                <p>{t("disclaimer_of_assurance")}</p>
                <br />
                <p>{t("legal_liability_limitation")}</p>
                <p>{t("legal_responsibility_limitation")}</p>
                <br />
                <span className=" font-bold">9. {t("Force_Majeure")}</span>
                <br />
                <p>{t("unforeseeable_events")}</p>
                <br />
                <p>{t("none_terminating_force_majeure")}</p>
                <br />
                <p>- {t("reasonable_preventive_measures")}</p>
                <p>- {t("notice_of_force_majeure")}</p>
                <br />
                <span className=" font-bold">10. {t("dispute_resolution")}</span>
                <br />
                <p>{t("collaborative_dispute_resolution")}</p>
                <br />
                <p>{t("court_adjudication")}</p>
                <br />
            </div>
        </div>

    </div>

    )
}
