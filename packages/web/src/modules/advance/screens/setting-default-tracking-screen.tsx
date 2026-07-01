import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import { isNullOrEmpty } from "core-common";
import { CONTRACT_DUPLICATE_UPDATE_OPTION, LeadLevelSetModel, SALE_TRACKING_RULE_APPLY_OPTION, SALE_TRACKING_RULE_DEFAULT_DATE_IMPORT } from "core-model";
import { SaleTrackingRuleContextProvider, useSaleTrackingRuleContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, RadioGroup, Toast } from "web-components";
import { DropdownSelectLevelSet, ModalNotiFyWarning } from "web-container";
import { DropdownSelectDefaultLevelImport } from "../components/general-setting/infinite-scoll-list-level";
import { ListLevelSetSet } from "../containers/general-setting/list-level-set";

export const SettingDefaultTrackingScreen = observer(() => {
    return (
        <SaleTrackingRuleContextProvider>
            <SaleTrackingConfig />
        </SaleTrackingRuleContextProvider>
    )
})

export const SaleTrackingConfig = observer(() => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "sale_tracking_rule" });
    const { data, onSubmit, onClear } = useSaleTrackingRuleContext()
    const navigate = useNavigate()
    const [isOpenModal, setOpenModal] = useState(false)

    const dataDefaultTrackingSet = [
        {
            value: SALE_TRACKING_RULE_DEFAULT_DATE_IMPORT.CREATION_DATE,
            label: t("default_produce_at")
        },
        {
            value: SALE_TRACKING_RULE_DEFAULT_DATE_IMPORT.IMPORT_DATE,
            label: t("real_create_at")
        },
    ]
    const dataUpdateAt = [
        {
            value: CONTRACT_DUPLICATE_UPDATE_OPTION.YES,
            label: t("yes")
        },
        {
            value: CONTRACT_DUPLICATE_UPDATE_OPTION.NO,
            label: t("no")
        },
    ]

    const dataOptionTrackingSet = [
        {
            value: SALE_TRACKING_RULE_APPLY_OPTION.UNUSE,
            label: t("not_setting_tracking_mode")
        },
        {
            value: SALE_TRACKING_RULE_APPLY_OPTION.USE_DEFAULT_SYSTEM_LEVEL_SET,
            label: t("use_default_tracking")
        },
    ]

    const checkNumber = (value) => {
        if (!isNaN(value)) {
            return Number(value)
        }
        return 0
    }

    const onClose = () => {
        onClear()
        setOpenModal(false)
        navigate("/advance/general_setting")
    }

    const validateInputField = () => {
        data.errorInputMonth = ""
        data.errorsSelectLevel = ""
        data.errorSelectTracker = ""
        let pass = true
        if (Boolean(data.duplicationRule.is_greatter_one) && data.duplicationRule.appear_times_value && isNullOrEmpty(data.duplicationRule.appear_times_value)) {
            data.errorInputMonth = "error_contact_duplication"
            pass = false
        }
        if (Boolean(data.noTrackingRule.tracking_set_import_option) && isNullOrEmpty(data.noTrackingRule.tracker_id)) {
            data.errorSelectTracker = "error_select_tracker"
            pass = false
        }
        if (Boolean(data.noTrackingRule.tracking_set_import_option) && isNullOrEmpty(data.noTrackingRule.default_level_id_import)) {
            data.errorsSelectLevel = "error_select_default_level_status"
            pass = false
        }
        return pass
    }

    const hnadleAcceptSetting = () => {
        let pass = validateInputField()
        if (pass) {
            setOpenModal(true)
        }
    }

    const onModalConfirm = async () => {
        try {
            showLoading()
            let resApi = await onSubmit()
            if (resApi.status) {
                Toast(resApi.message || "", 'success')
                onClose()
            } else {
                Toast(resApi.message || "", 'error')
            }
            hideLoading()

        } catch (error) {
            hideLoading()
        }

    }

    const onResetValue = (item) => {
        data.noTrackingRule.tracking_set_import_option = item.value
        data.noTrackingRule.tracker_id = undefined
    }

    const handleSelectLevelSet = (levelset: LeadLevelSetModel) => {
        data.noTrackingRule.tracker_id = levelset.id
        if (levelset.levels && levelset.levels.length > 0) {
            let findDefaultLevel = levelset.levels.find(el => el.is_default == 1)
            data.noTrackingRule.default_level_id_import = findDefaultLevel?.id
        }
    }

    const handleCombackPrevious = () => {
        onClear()
        navigate("/advance/general_setting")
    }

    useEffect(() => {
        if (data.isLoading) {
            showLoading()
        } else {
            hideLoading()
        }
    }, [data.isLoading])

    return (
        <div className="w-full h-full flex flex-col">
            <div className="h-[48px] px-3 flex flex-row items-center border-b border-gray-100 ">
                <span className="text-llg font-medium">{t("config_tracking_sale_default")}</span>
            </div>
            <div className="flex-1 w-full p-3 space-y-3">
                <div className="w-full flex flex-col space-y-3">
                    <li className="w-full text-llg font-medium">
                        {t("duplicate_contact")}
                    </li>
                    <div className="flex flex-row space-x-2 items-start justify-start">
                        <span className="w-[300px] text-lmd text-right mt-1.5">{t("define_duplicate_contact")}:</span>
                        <div className="flex flex-col items-start">
                            <div className="w-full flex flex-row items-center space-x-2">
                                <CheckBox
                                    primary
                                    size="xs"
                                    checked={Boolean(data.duplicationRule.is_greatter_one)}
                                    className=""
                                    onChange={() => {
                                        Boolean(data.duplicationRule.is_greatter_one) ? data.duplicationRule.is_greatter_one = 0 : data.duplicationRule.is_greatter_one = 1
                                    }}
                                />
                                <span className="text-lmd">{t("appear_more_than_one")}</span>
                                <input
                                    value={data.duplicationRule.appear_times_value}
                                    onChange={(e) => data.duplicationRule.appear_times_value = checkNumber(e.target.value)}
                                    className="w-10 outline-none text-center border-b text-lmd"
                                />
                                <span className="text-lmd">{t("month")}</span>
                                {data.errorInputMonth && <span className="text-red-300 text-lxs">{t(data.errorInputMonth)}</span>}
                            </div>
                            <div className="w-full flex flex-row items-center space-x-2">
                                <CheckBox
                                    primary
                                    size="xs"
                                    checked={Boolean(data.duplicationRule.different_products)}
                                    className=""
                                    onChange={() => {
                                        Boolean(data.duplicationRule.different_products) ? data.duplicationRule.different_products = 0 : data.duplicationRule.different_products = 1
                                    }}
                                />
                                <span className="text-lmd">{t("has_mutiple_attracted_product")}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-row space-x-2 items-start justify-start">
                        <span className="w-[300px] text-lmd text-right mt-1">{t("update_import_date_at")}:</span>
                        <div className="flex flex-col items-start">
                            <RadioGroup
                                vertical
                                value={data.duplicationRule.update_imported_at}
                                primary
                                size="xs"
                                className="space-y-1.5 text-lmd"
                                data={dataUpdateAt}
                                onChange={(value) => data.duplicationRule.update_imported_at = value}
                            />
                        </div>
                    </div>
                </div>
                <div className="w-full flex flex-col space-y-3">
                    <li className="w-full text-llg font-medium">
                        {t("settting_tracking_status_to_subject_has_tracking")}
                    </li>
                    <div className="flex flex-row space-x-2 items-start justify-start">
                        <span className="w-[300px] text-lmd text-right mt-1">{t("default_tracking_set")}:</span>
                        <div className="flex flex-col space-y-1.5">
                            {dataOptionTrackingSet.map((item, index) => (
                                <div key={index} className="flex flex-col space-y-1">
                                    <button onClick={(e) => {
                                        onResetValue(item)
                                        e.stopPropagation()
                                    }}
                                        className="flex flex-row items-center space-x-1" key={index}>
                                        <div className='w-6 h-6 flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                                            {data.noTrackingRule.tracking_set_import_option !== item.value ?
                                                <Icon path={mdiRadioboxBlank}
                                                    size={"16px"} color={Colors.gray[800]}
                                                />
                                                :
                                                <Icon path={mdiRadioboxMarked}
                                                    size={"16px"} color={Colors.blue[600]}
                                                />
                                            }
                                        </div>

                                        {item.value == SALE_TRACKING_RULE_APPLY_OPTION.UNUSE && <div className='flex flex-row items-center text-lmd'>
                                            <span>{item.label}</span>
                                        </div>}
                                        {item.value == SALE_TRACKING_RULE_APPLY_OPTION.USE_DEFAULT_SYSTEM_LEVEL_SET &&
                                            <div className='flex flex-row items-center space-x-2 text-lmd'>
                                                <span>{item.label}:</span>
                                                <DropdownSelectLevelSet
                                                    template="select"
                                                    disabled={data.noTrackingRule.tracking_set_import_option == SALE_TRACKING_RULE_APPLY_OPTION.UNUSE ? true : false}
                                                    levelSetId={data.noTrackingRule.tracker_id}
                                                    onSelect={(levelset) => {
                                                        handleSelectLevelSet(levelset)
                                                    }}
                                                />
                                            </div>
                                        }
                                    </button>
                                    {item.value == SALE_TRACKING_RULE_APPLY_OPTION.USE_DEFAULT_SYSTEM_LEVEL_SET &&
                                        <div className="flex flex-row">
                                            <div className="w-6"></div>
                                            {data.errorSelectTracker && <span className="text-red-300 text-lxs">{t(data.errorSelectTracker)}</span>}
                                        </div>
                                    }

                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-row space-x-2 items-start">
                        <span className="w-[300px] flex-none text-lmd text-right">{t("default_import_tracking")}:</span>
                        <div className="flex flex-row items-center">
                            {data.noTrackingRule.tracking_set_import_option === SALE_TRACKING_RULE_APPLY_OPTION.UNUSE &&
                                <span className="text-lmd">{t("emty")}</span>
                            }
                            {data.noTrackingRule.tracking_set_import_option === SALE_TRACKING_RULE_APPLY_OPTION.USE_DEFAULT_SYSTEM_LEVEL_SET &&
                                <div className="flex flex-col space-y-1">
                                    <DropdownSelectDefaultLevelImport
                                        disabled={data.noTrackingRule.tracker_id ? false : true}
                                        trackerId={data.noTrackingRule.tracker_id}
                                        levelId={data.noTrackingRule.default_level_id_import}
                                        onSelect={level => data.noTrackingRule.default_level_id_import = level.id}
                                    />
                                    {/* <ListLevelContact
                                        disabled={data.noTrackingRule.tracker_id ? false : true}
                                        trackerId={data.noTrackingRule.tracker_id}
                                        levelId={data.noTrackingRule.default_level_id_import}
                                        onSelect={level => data.noTrackingRule.default_level_id_import = level.id}
                                    /> */}
                                    {data.errorsSelectLevel && <span className="text-red-300 text-lxs">{t(data.errorsSelectLevel)}</span>}
                                </div>
                            }

                        </div>
                    </div>
                    <div className="flex flex-row space-x-2 items-start justify-start">
                        <span className="w-[300px] text-lmd text-right mt-1">{t("default_create_at")}:</span>
                        <div className="flex flex-col items-start">
                            <RadioGroup
                                vertical
                                value={data.noTrackingRule.default_date_import}
                                primary
                                size="xs"
                                className="space-y-1.5 text-lmd"
                                data={dataDefaultTrackingSet}
                                onChange={(value) => data.noTrackingRule.default_date_import = value}
                            />
                        </div>
                    </div>
                </div>
                <div className="w-full flex flex-col space-y-3">
                    <li className="w-full text-llg font-medium">
                        {t("settting_tracking_status_to_subject_hasn't_tracking")}
                    </li>
                    <ListLevelSetSet />
                </div>
            </div>
            <div className="flex flex-row border-t border-gray-100 p-2 justify-end">
                <ButtonBase
                    size="small"
                    template="ActionBase"
                    onClick={() => handleCombackPrevious()}
                    label={t("back") || ""}
                />
                <ButtonBase
                    size="small"
                    template="ActionBlue"
                    onClick={() => hnadleAcceptSetting()}
                    label={t("confirm") || ""}
                />
            </div>
            <ModalNotiFyWarning
                message={t("notify_warning") || ""}
                isOpenModal={isOpenModal}
                onCloseModal={setOpenModal}
                onCancel={() => setOpenModal(false)}
                onConfirm={() => onModalConfirm()}
            />
        </div>
    )
})