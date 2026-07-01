import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { fadeIn } from "src/base/base-temp/fadeIn";

export const PrivacyPolicyScreen = () => {
    const [t, i18n, ready] = useTranslation('privacy-policy');

    return (<div className=" w-full flex flex-col">

        <div className=" py-5 bg-[#058C52] text-white font-medium text-2xl w-full text-center md:text-[44px] md:py-[44px]">
            <motion.div
                variants={fadeIn("up", 0.1)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}>
                {t("privacy_policy")}
            </motion.div>
        </div>
        <div className=" flex flex-col items-center">
            <div className=" w-full flex flex-col px-4 py-5 md:text-llg   max-w-[1216px] md:px-[70px] lg:px-4">
                <p>{t("privacy_policy_ores_vietnam")}</p>
                <br />
                <p>{t("terms_of_service_and_privacy_policy_integration")}</p>
                <br />
                <span className=" font-bold">1. {t("define")}</span>
                <br />
                <p>{t("privacy_policy_definitions")}</p>
                <br />
                <p>- {t("company_identifier_OWS_Vietnam")}</p>
                <br />
                <p>- {t("client_definition_Ores")}</p>
                <br />
                <p>- {t("user_definition_Ores")}</p>
                <br />
                <p>- {t("guest_definition_Ores")}</p>
                <br />
                <p>- {t("contract_definition_Ores")}</p>
                <br />
                <p>- {t("service_definition_Ores")}</p>
                <br />
                <div className=" ml-5 md:ml-14 flex flex-col">
                    <p>+ {t("service_website_Ores_and_related_sites")}</p>
                    <p>+ {t("service_mobile_and_tablet_applications")}</p>
                    <p>+ {t("service_other_Ores_provides")}</p>
                    <p>+ {t("service_Ores_website")}</p>
                </div>
                <br />
                <p>- {t("customer_data_Ores")}</p>
                <br />
                <p>- {t("personal_data_definition")}</p>
                <br />
                <p>- {t("personal_data_categories_ND_13")}</p>
                <br />
                <p>- {t("data_subject_definition_Ores")}</p>
                <br />
                <p>- {t("general_area_Ores_site")}</p>
                <br />
                <p>- {t("restricted_area_Ores_site")}</p>
                <br />
                <p>- {t("service_duration_Ores_customer")}</p>
                <br />
                <span className=" font-bold">2. {t("collected_information_Ores")}</span>
                <br />
                <p>{t("gathered_data_types_Ores")}</p>
                <br />
                <span className=" font-bold">2.1 {t("customer_provided_data_Ores")}</span>
                <br />
                <p>{t("data_requested_Ores_contract_signing")}</p>
                <br />
                <span className=" font-bold">2.2 {t("user_provided_data")}</span>
                <br />
                <p>{t("user_acknowledgement_access_permissions")}</p>
                <br />
                <p>{t("user_control_over_personal_data")}</p>
                <br />
                <span className=" font-bold">2.3 {t("automatically_collected_data")}</span>
                <br />
                <p>{t("automatically_collected_information_cookies_web_beacons")}</p>
                <br />
                <p>{t("email_interaction_data_collection")}</p>
                <br />
                <span className=" font-bold">2.4 {t("integrated_services")}</span>
                <br />
                <p>{t("integrated_service_options")}</p>
                <br />
                <p>{t("consent_integrated_service_access")}</p>
                <br />
                <p>{t("careful_review_integrated_service_terms")}</p>
                <br />
                <span className=" font-bold">2.5 {t("data_information_collected_from_other_sources")}</span>
                <br />
                <p>{t("third_party_data_collection")}</p>
                <br />
                <p>{t("partner_data_collection")}</p>
                <p>{t("guest_data_collection")}</p>
                <p>{t("marketing_information_provision")}</p>
                <br />
                <span className=" font-bold">2.6 {t("No_Data_Collection_Ores")}</span>
                <br />
                <p>{t("no_sensitive_data_collections")}</p>
                <br />
                <p>{t("contact_for_questions")}</p>
                <br />
                <span className=" font-bold">3. {t("Data_Collection_Purposes")}</span>
                <br />
                <span className=" font-bold">3.1 {t("operation")}</span>
                <br />
                <p>{t("service_operation")}</p>
                <br />
                <p>{t("data_processing_operations")}</p>
                <br />
                <p>*{t("for_users_customers_Ores")}</p>
                <br />
                <p>{t("responsibility_data_compliance")}</p>
                <br />
                <p>*{t("for_data_subjects_with_uploaded_personal_data")}</p>
                <br />
                <p>{t("support_data_subjects_Ores")}</p>
                <br />
                <span className=" font-bold">3.2 {t("enhance_improve")}</span>
                <br />
                <p>{t("enhance_user_experience")}:</p>
                <span className=" font-bold">3.3 {t("communications")}</span>
                <br />
                <p>{t("customer_communications")}</p>
                <br />
                <span className=" font-bold">3.4 {t("Cookies_and_Behavior_Tracking")}</span>
                <br />
                <p>{t("automatic_data_collection_and_behavior_tracking")}</p>
                <br />
                <p>{t("cookies_and_behavior_tracking")}</p>
                <br />
                <span className=" font-bold">3.5 {t("analysis")}</span>
                <br />
                <p>{t("google_analytics_privacy_and_data_sharing")}</p>
                <br />
                <span className=" font-bold">4. {t("data_security_protocols")}</span>
                <br />
                <p>{t("data_disclosure_and_sharing")}</p>
                <br />
                <span className=" font-bold">4.1 {t("Unrestricted_Data_Disclosure")}</span>
                <br />
                <p>{t("Voluntary_User_Data_Disclosure")}</p>
                <br />
                <span className=" font-bold">4.2 {t("ores_customer_system_users")}</span>
                <br />
                <p>{t("user_service_accessibility")}</p>
                <br />
                <span className=" font-bold">4.3 {t("other_service_providers")}</span>
                <br />
                <p>{t("ores_service_providers")}</p>
                <br />
                <p>{t("limited_access_service_providers")}</p>
                <br />
                <p>{t("security_commitment_service_providers")}</p>
                <br />
                <span className=" font-bold">4.4 {t("non_identifiable_personal_information")}</span>
                <br />
                <p>{t("aggregate_non_identifiable_data_access")}</p>
                <br />
                <span className=" font-bold">4.5 {t("government_regulations_legal_compliance")}</span>
                <br />
                <p>{t("legal_disclosure_policy")}</p>
                <br />
                <p>{t("data_disclosure_rights_reserved")}</p>
                <br />
                <span className=" font-bold">4.6 {t("ownership_rights_alteration")}</span>
                <br />
                <p>{t("business_restructuring_data_transfer")}</p>
                <br />
                <p>{t("data_transfer_commitment")}</p>
                <br />
                <span className=" font-bold">5. {t("data_subject_rights_and_obligations")}</span>
                <br />
                <span className=" font-bold">5.1 {t("data_subject_rights")}</span>
                <br />
                <p>{t("data_subject_privacy_rights")}</p>
                <br />
                <p>{t("data_subject_legal_reference")}</p>
                <br />
                <p> {t("personal_data_collection_processing")}</p>
                <p> {t("requesting_personal_data_rights")}</p>
                <br />
                <p> {t("personal_data_request_processing")}</p>
                <br />
                <p> {t("data_request_limitations_notice")}</p>
                <br />
                <p> {t("data_protection_scope_clarification")}</p>
                <br />
                <p> {t("personal_data_processing_ores_as_data_processor")}</p>
                <p> {t("ores_role_as_data_processor")}</p>
                <br />
                <p> {t("data_subject_rights_customer_responsibility")}</p>
                <br />
                <p> {t("data_subject_rights_customer_support")}</p>
                <br />
                <span className=" font-bold">5.2 {t("data_subject_obligations")}</span>
                <br />
                <p> {t("additional_user_obligations")}</p>
                <br />
                <p> {t("user_responsibility_data_accuracy")}</p>
                <p> {t("user_respect_privacy_regulations")}</p>
                <p> {t("user_data_protection_responsibility")}</p>
                <p> {t("user_reporting_data_breach")}</p>
                <br />
                <span className=" font-bold">6. {t("third_party_services_provided")}</span>
                <br />
                <p> {t("third_party_services_included")}</p>
                <br />
                <p> {t("example")}</p>
                <br />
                <p> {t("third_party_call_center_integration")}</p>
                <br />
                <span className=" font-bold">7. {t("Data_Protection")}</span>
                <br />
                <p> {t("data_protection_measures")}</p>
                <br />
                <p> {t("data_security_imperfections")}</p>
                <br />
                <p> {t("Customer_Data_Security_Policies")}</p>
                <br />
                <span className=" font-bold">7.1 {t("data_security_measures")}</span>
                <br />
                <p> {t("data_security_compliance")}</p>
                <p> {t("sever_services")}</p>
                <br />
                <p> {t("Secure_Service_Access")}</p>
                <br />
                <span className=" font-bold">7.2 {t("potential_unintended_consequences")}</span>
                <br />
                <p> {t("data_security_no_guarantee")}</p>
                <br />
                <p> {t("potential_unintended_consequences_examples")}</p>
                <br />
                <p> {t("unintended_incident_response")}</p>
                <br />
                <span className=" font-bold">8. {t("Data_Storage")}</span>
                <br />
                <p> {t("Data_Retention")}</p>
                <br />
                <span className=" font-bold">9. {t("Data_Transfer")}</span>
                <br />
                <p> {t("data_transfer_vietnam")}</p>
                <br />
                <span className=" font-bold">10. {t("policy_adjustments")}</span>
                <br />
                <p> {t("policy_updates_and_adjustments")}</p>
                <br />
                <p> {t("customer_order_user")}</p>
                <br />
                <p> {t("recomment_ores")}</p>
                <br />
                <span className=" font-bold">11. {t("contact_ores")}</span>
                <br />
                <p> {t("contact_for_support_queries")}</p>
                <br />
                <p> {t("policy_explained_and_compliant_with_vietnam_law")}</p>
                <br />
            </div>
        </div>

    </div>

    )
}
