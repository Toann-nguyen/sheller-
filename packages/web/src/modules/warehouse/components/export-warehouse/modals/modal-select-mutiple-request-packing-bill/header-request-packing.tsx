import { REASON_PACKING_REQUIREMENTS_TYPE, REFERENCE_SUBTAB } from "core-model";
import { MutipleSelectRequestPackingBillConctext, MutipleSelectRequestPackingBillType, useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerCustom, IconBase, RadioGroup } from "web-components";

interface Iprops {
    onCloseModal: (value: boolean) => void;
}

export const HeaderRequestPacking = observer(({ onCloseModal }: Iprops) => {
    const { data } = useCreateExportWarehousesContext()
    const { onRefresh, filter } = useContext(MutipleSelectRequestPackingBillConctext) as MutipleSelectRequestPackingBillType;
    const [t, i18n, ready] = useTranslation("packing_requirements");
    const dataCheckbox = [
        { value: REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_BUNDLE, label: `${t("radio_new_product")}` },
        { value: REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_GROUP, label: `${t("radio_combo")}` }
    ]
    const convertToType = (reason) => {
        let type;
        if (reason = REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_BUNDLE) {
            type = REFERENCE_SUBTAB.REQUEST_PACKING_REASON_TYPE_BUNDLE
        }
        if (reason = REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_GROUP) {
            type = REFERENCE_SUBTAB.REQUEST_PACKING_REASON_TYPE_GROUP
        }
        return type
    }

    return (
        <div className="w-full flex justify-between items-center px-4 py-4 border-b">
            <span className="font-medium text-llg">{t("header_title")}</span>
            <RadioGroup
                size="xs"
                disabled={data.data_request_packing && data.data_request_packing?.length > 0 ? true : false}
                value={filter.reason_type}
                data={dataCheckbox}
                onChange={(type) => {
                    filter.reason_type = type
                    data.reference_subtab = convertToType(type)
                }}
                primary />
            <div className="flex items-center">
                <div className="flex space-x-2">
                    <DatePickerCustom
                        onChange={(start, end) => {
                            filter.types[0].start = start.format('DD-MM-YYYY');
                            filter.types[0].end = end.format('DD-MM-YYYY');
                            onRefresh();
                        }}
                        startDate={moment(filter.types[0].start, 'DD-MM-YYYY')}
                        endDate={moment(filter.types[0].end, 'DD-MM-YYYY')}
                    />
                    <button onClick={() => { onCloseModal(false) }}><IconBase icon="close-outline" /></button>
                </div>
            </div>
        </div>
    )
})