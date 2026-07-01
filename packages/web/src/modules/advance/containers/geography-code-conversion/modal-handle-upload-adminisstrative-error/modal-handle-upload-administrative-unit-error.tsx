import { Modal } from "antd";
import { isNullOrEmpty } from "core-common";
import { ADD_GEOGRAPHY_OPTION } from "core-model";
import { useGeographyCodeOcnvertionContext } from "core-modules";
import { AdministrativeUnitExtension, ShippingPartnerWithAdministativeUnit } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from 'react-i18next';
import { SelectAdress } from "src/modules/advance/components/geography-code-conversion/select-administrative-adress";
import { ButtonBase, CheckBoxRadius, IconBase, ImageView, Toast } from "web-components";
import "./modal-handle-upload-administrative-unit-error.css";

interface IProps {
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void
    shippingPartner?: ShippingPartnerWithAdministativeUnit
    type?: ADD_GEOGRAPHY_OPTION
}

export const ModalHandleProvinceCodeConvertError = observer(({ onCloseModal, isOpenModal, shippingPartner, type }: IProps) => {
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    const { data } = useGeographyCodeOcnvertionContext()

    const checkToPass = (item: AdministrativeUnitExtension) => {
        let pass = true
        if (isNullOrEmpty(item.ship_vendor_administrative_name)) {
            pass = false
        }
        if (isNullOrEmpty(item.name)) {
            pass = false
        }
        if (isNullOrEmpty(item.shipping_vendor_gso_id?.toString())) {
            pass = false
        }
        if (isNullOrEmpty(item.gso_id?.toString())) {
            pass = false
        }
        return pass
    }

    const ValidateDataImportError = (item: AdministrativeUnitExtension) => {
        let pass = false
        if (item.action == "skip") {
            pass = true
        }
        if (item.action == "add") {
            pass = checkToPass(item)
        }
        return pass
    }

    const checkAllErrorItemHadHndled = async () => {
        let pass = true
        let message = ""
        let listItemAlreadyFixError: AdministrativeUnitExtension[] = []
        for (const administrative of data.dataImportError) {
            let isCanAcceptable = ValidateDataImportError(administrative)
            if (isCanAcceptable && administrative.action == "add") {
                let itemDuplicate = listItemAlreadyFixError.find(obj => obj.gso_id == administrative.gso_id ||
                    obj.shipping_vendor_gso_id == administrative.ship_vendor_administrative_name ||
                    obj.name == administrative.name ||
                    obj.gso_id == administrative.gso_id
                );
                if (itemDuplicate) {
                    pass = false
                    message = "each_administrative_has_only_one_code_conversion"
                    break
                }

                if (!itemDuplicate) {
                    listItemAlreadyFixError = [...listItemAlreadyFixError, administrative]
                }
            }
            if (!isCanAcceptable) {
                pass = false
                message = "error_input_administrative_info"
                break
            }
        }

        return { pass, message, listItemAlreadyFixError }
    }

    const removeMatchingObjects = (array1: AdministrativeUnitExtension[], array2: Map<string | number | undefined, AdministrativeUnitExtension>): AdministrativeUnitExtension[] => {
        return array1.filter(obj => !array2.has(`${obj.shipping_vendor_gso_id}${obj.ship_vendor_administrative_name}${obj.gso_id}`)); // Filter out matching objects
    }

    const onConfirm = async () => {
        try {
            let { pass, message, listItemAlreadyFixError } = await checkAllErrorItemHadHndled()
            if (pass) {
                let dataRemoveDuplicate = removeMatchingObjects(data.dataImportFromExcell, data.dataImportErrorOriginal)
                data.dataImportFromExcell = dataRemoveDuplicate
                listItemAlreadyFixError.map(el => {
                    el.name_extension = el.ship_vendor_administrative_name
                    el.ship_vendor_administrative_name = el.name
                    return el
                })
                data.dataImportFromExcell = [...data.dataImportFromExcell, ...listItemAlreadyFixError]
                onClose()
            } else {
                Toast(t(message), "error")
            }
        } catch (error) {
            console.log(error, "e")
        }
    }

    const onClose = () => {
        onCloseModal(false);
        data.dataImportError = []
    }

    const convertType = (type) => {
        if (type === ADD_GEOGRAPHY_OPTION.PROVINCE) {
            return "city"
        }
        if (type === ADD_GEOGRAPHY_OPTION.DISTRICT) {
            return "district"
        }
        if (type === ADD_GEOGRAPHY_OPTION.WARD) {
            return "wards"
        }
        return "city"
    }

    return (
        <Modal
            closable={false}
            open={isOpenModal}
            footer={null}
            width={900}
            className='ant-upload-province-code-convert-error'
        >
            <div className='w-full h-full flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center px-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("announcement")}</span>
                    <button
                        onClick={() => {
                            onClose()
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>
                <div className="flex flex-col w-full px-4 py-3  space-y-4">
                    <div className="w-full">
                        {type === ADD_GEOGRAPHY_OPTION.PROVINCE && <span className="text-lmd">
                            {t("not_found_province_on_system")}
                        </span>}
                        {type === ADD_GEOGRAPHY_OPTION.DISTRICT && <span className="text-lmd">
                            {t("not_found_district_on_system")}
                        </span>}
                        {type === ADD_GEOGRAPHY_OPTION.WARD && <span className="text-lmd">
                            {t("not_found_ward_on_system")}
                        </span>}
                    </div>
                    <div className="flex flex-col w-full">
                        <div className="w-full flex flex-row border border-gray-100">
                            <div className="flex-[2] flex flex-col justify-center pl-2 border-r border-gray-100">
                                <span className="text-lmd font-medium">
                                    {t("province")}
                                </span>
                            </div>
                            <div className="flex-1 flex flex-col justify-center items-center relative border-r border-gray-100">
                                <div className="text-lmd z-10">
                                    GSO
                                </div>
                                <div className="absolute top-1 right-1 z-0 ">
                                    {shippingPartner?.image_ids && shippingPartner?.image_ids.length > 0 ?
                                        <ImageView id={shippingPartner.image_ids[0]} className="w-[48px] h-[20px]" />
                                        :
                                        <img className="w-[48px] h-[26px] object-cover"
                                            src="/images/logo.png"
                                        />
                                    }
                                </div>
                            </div>
                            <div className="flex-1 flex flex-col justify-center items-center border-r border-gray-100">
                                <span className="text-lmd">
                                    GSO
                                </span>
                            </div>
                            <div className="flex-[4] flex flex-col">
                                <div className="w-full h-[36px] flex items-center justify-center border-b border-gray-100">
                                    <span className="text-lmd">
                                        {t("action")}
                                    </span>
                                </div>
                                <div className="w-full h-[32px] flex flex-row">
                                    <div className="flex-1 items-center justify-center flex border-r border-gray-100">{t("other_name")}</div>
                                    <div className="flex-1 items-center justify-center flex border-r border-gray-100">{t("add_new")}</div>
                                    <div className="flex-1 items-center justify-center flex">{t("skip")}</div>
                                </div>
                            </div>
                        </div>
                        <div className="h-[230px] overflow-y-auto w-full flex flex-col">
                            {data.dataImportError.map((el, index) => (
                                <div key={index} className="w-full h-[40px] flex flex-row border-gray-100 border border-t-0">
                                    <div className="flex-[2] flex flex-col justify-center border-r border-gray-100">
                                        <input
                                            className="w-full h-full text-lmd pl-2 font-medium outline-offset-[-1px] outline-blue-300"
                                            value={el.ship_vendor_administrative_name || ""}
                                            onChange={(e) => el.ship_vendor_administrative_name = e.target.value}
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-center items-center border-r border-gray-100">
                                        <input
                                            className="w-full h-full text-center outline-offset-[-1px] outline-blue-300"
                                            value={el.shipping_vendor_gso_id || ""}
                                            onChange={(e) => el.shipping_vendor_gso_id = e.target.value}
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-center items-center border-r border-gray-100">
                                        <input
                                            className="w-full h-full text-center outline-offset-[-1px] outline-blue-300"
                                            value={el.gso_id || ""}
                                            onChange={(e) => el.gso_id = e.target.value}
                                        />
                                    </div>
                                    <div className="flex-[4] flex flex-row">
                                        <div className="flex-1 items-center justify-center flex border-r border-gray-100 ">
                                            <div className="w-full px-2">
                                                <SelectAdress
                                                    type={convertType(type)}
                                                    value={el.name}
                                                    onSelect={(item) => el.name = item.name}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-1 items-center justify-center flex border-r border-gray-100">
                                            <CheckBoxRadius
                                                primary
                                                checked={el.action == "add"}
                                                onChange={() => el.action = "add"}
                                            />
                                        </div>
                                        <div className="flex-1 items-center justify-center flex">
                                            <CheckBoxRadius
                                                primary
                                                checked={el.action == "skip"}
                                                onChange={() => el.action = "skip"}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex flex-row border-t border-gray-100 px-4 py-2 justify-end">
                    <ButtonBase
                        label={t('cancel') || ''}
                        size='xs'
                        onClick={() => onClose()}
                        template="ActionBase"
                    />
                    <ButtonBase
                        iconLeft='save-outline'
                        label={t('confirm') || ''}
                        size='xs'
                        onClick={() => onConfirm()}
                        template="ActionBlue"
                    />
                </div>
            </div>
        </Modal>

    );
})