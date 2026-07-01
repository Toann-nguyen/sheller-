import { ADD_GEOGRAPHY_OPTION } from "core-model";
import { useGeographyCodeOcnvertionContext } from "core-modules";
import { AdministrativeUnitExtension } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, RadioGroup, Toast } from "web-components";
import { ModalHandleProvinceCodeConvertError } from "../modal-handle-upload-adminisstrative-error/modal-handle-upload-administrative-unit-error";
import { AddDistrictConversionCode } from "./add-district-conversion-code";
import { AddProvinceConversionCode } from "./add-province-conversion-code";
import { AddWardConversionCode } from "./add-ward-conversion-code";

interface Iprops {
    isCreate?: boolean
    setCreate: (value) => void
}

export const CreateGeographicConvert = observer(({ isCreate, setCreate }: Iprops) => {
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    const { data, onAddDistrictLists, onAddWardLists, onAddProvinceLists, onClearData } = useGeographyCodeOcnvertionContext()
    const [isOpentModal, onOpentModal] = useState(false)

    const checkItemNotMatchWithSystem = async () => {
        let status: { pass: boolean, numberError: number } = { pass: true, numberError: 0 };
        const errors: AdministrativeUnitExtension[] = [];
        const seenGsoIds = new Set<string | number | undefined>();

        for (const unit of data.dataImportFromExcell) {
            // Check for duplicate gso_id
            if (seenGsoIds.has(unit.gso_id)) {
                // Duplicate gso_id, put it in the errors array
                errors.push(JSON.parse(JSON.stringify(
                    {
                        ...unit,
                        name: data.dataCoreAdministrative.get(unit.gso_id)?.name
                    }
                )));
            } else {
                seenGsoIds.add(unit.gso_id);

                if (data.dataCoreAdministrative.has(unit.gso_id)) {
                    const itemExit = data.dataCoreAdministrative.get(unit.gso_id);
                    if (!itemExit || itemExit.name != unit.ship_vendor_administrative_name || !unit.shipping_vendor_gso_id) {
                        errors.push(JSON.parse(JSON.stringify(
                            {
                                ...unit,
                                name: data.dataCoreAdministrative.get(unit.gso_id)?.name
                            }
                        )));
                    }
                } else {
                    errors.push(JSON.parse(JSON.stringify(
                        {
                            ...unit,
                            name: data.dataCoreAdministrative.get(unit.gso_id)?.name
                        }
                    )));
                }
            }
        }

        data.dataImportError = errors;
        data.dataImportErrorOriginal = new Map(
            errors.map(obj => {
                return [`${obj.shipping_vendor_gso_id}${obj.ship_vendor_administrative_name}${obj.gso_id}`, obj];
            }),
        );

        if (errors.length > 100) {
            status.pass = false;
            status.numberError = errors.length;
        }
        if (errors.length < 100) {
            status.pass = true;
            status.numberError = errors.length;
        }

        return status;
    }

    const onSubmit = async () => {
        try {
            let check1 = data.dataImportFromExcell.length > 0
            let status = await checkItemNotMatchWithSystem()
            if (!check1) return
            if (status.numberError > 100) {
                Toast(t("has_too_many_error"), "error")
            }
            if (status.numberError < 100 && status.numberError > 0 && status.pass) {
                onOpentModal(true)
            }
            if (status.numberError == 0) {
                callApiToAddGeographyCodeConvert()
            }
        } catch (error) {
            console.log(error)
        }
    }

    const onAddProvinceCodeConvert = async () => {
        try {
            showLoading()
            let responseApi = await onAddProvinceLists(data.dataImportFromExcell, data.shipping_partner_selected[0])
            if (responseApi.status) {
                Toast(t("add_list_province_code_conversion_success"), "success")
                onClose()
            } else {
                Toast(responseApi.message || "", "error")
            }
            hideLoading()
        } catch (error) {
        }
    }
    const onAddDistricteCodeConvert = async () => {
        try {
            showLoading()
            let responseApi = await onAddDistrictLists(data.dataImportFromExcell, data.shipping_partner_selected[0])
            if (responseApi.status) {
                Toast(t("add_list_district_code_conversion_success"), "success")
                onClose()
            } else {
                Toast(responseApi.message || "", "error")
            }
            hideLoading()
        } catch (error) {

        }
    }
    const onAddWardCodeConvert = async () => {
        try {
            showLoading()
            let responseApi = await onAddWardLists(data.dataImportFromExcell, data.shipping_partner_selected[0])
            if (responseApi.status) {
                Toast(t("add_list_ward_code_conversion_success"), "success")
                onClose()
            } else {
                Toast(responseApi.message || "", "error")
            }
            hideLoading()
        } catch (error) {

        }
    }

    const callApiToAddGeographyCodeConvert = () => {
        if (data.addOption == ADD_GEOGRAPHY_OPTION.PROVINCE) {
            onAddProvinceCodeConvert()
        }
        if (data.addOption == ADD_GEOGRAPHY_OPTION.DISTRICT) {
            onAddDistricteCodeConvert()
        }
        if (data.addOption == ADD_GEOGRAPHY_OPTION.WARD) {
            onAddWardCodeConvert()
        }
    }

    const onClose = () => {
        setCreate(false)
        onClearData()
    }

    return (
        <div className="w-full h-full">
            <div className='w-full h-[48px] flex justify-between items-center px-3 py-2 border-b flex-none border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('add_new_geography_convertsion')}</span>
            </div>
            <div className="flex flex-row space-x-2 items-center px-3 h-[48px] border-b border-gray-100">
                <span className="text-lmd">{t("conversion_grade")}</span>
                <RadioGroup
                    value={data.addOption}
                    onChange={value => {
                        data.addOption = value
                        data.dataImportFromExcell = []
                    }}
                    primary
                    size="xs"
                    data={[
                        {
                            value: ADD_GEOGRAPHY_OPTION.PROVINCE,
                            label: t("province"),
                        },
                        {
                            value: ADD_GEOGRAPHY_OPTION.DISTRICT,
                            label: t("district"),
                        },
                        {
                            value: ADD_GEOGRAPHY_OPTION.WARD,
                            label: t("ward"),
                        },
                    ]}
                />
            </div>
            {data.addOption == ADD_GEOGRAPHY_OPTION.PROVINCE &&
                <AddProvinceConversionCode />
            }
            {data.addOption == ADD_GEOGRAPHY_OPTION.DISTRICT &&
                <AddDistrictConversionCode />
            }
            {data.addOption == ADD_GEOGRAPHY_OPTION.WARD &&
                <AddWardConversionCode />
            }

            <div className="flex flex-row space-x-2 items-center justify-end px-3 h-[48px] border-b border-t border-gray-100">
                <ButtonBase
                    label={t('cancel') || ''}
                    size='xs'
                    onClick={() => onClose()}
                    template="ActionBase"
                />
                <ButtonBase
                    iconLeft='save-outline'
                    label={t('add_new') || ''}
                    size='xs'
                    onClick={() => onSubmit()}
                    template="ActionBlue"
                />

                <ModalHandleProvinceCodeConvertError
                    type={data.addOption}
                    shippingPartner={data.shipping_partner_selected[0]}
                    onCloseModal={onOpentModal}
                    isOpenModal={isOpentModal}
                />
            </div>
        </div>
    )
})