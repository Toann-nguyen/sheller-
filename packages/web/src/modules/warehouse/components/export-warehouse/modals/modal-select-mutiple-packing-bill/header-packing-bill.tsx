import { REFERENCE_SUBTAB, WAREHOUSE_PACKING_TYPE } from "core-model";
import { MutipleSelectPackingBillForExportConctext, MutipleSelectPackingBillForExportType, useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerCustom, IconBase, RadioGroup } from "web-components";

interface Iprops {
    onCloseModal: (value: boolean) => void;
}

export const HeaderPackingBillSelect = observer(({ onCloseModal }: Iprops) => {
    const { data } = useCreateExportWarehousesContext()
    const { onRefresh, filter } = useContext(MutipleSelectPackingBillForExportConctext) as MutipleSelectPackingBillForExportType;
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const dataCheckbox = [
        { value: WAREHOUSE_PACKING_TYPE.ORDER, label: `${t("order")}` },
        { value: WAREHOUSE_PACKING_TYPE.COMBO, label: `${t("to_combo")}` },
        { value: WAREHOUSE_PACKING_TYPE.NEW_PRODUCT, label: `${t("new_product")}` }
    ]// radio checkbox header

    const convertToType = (reason) => {
        let type;
        if (reason = WAREHOUSE_PACKING_TYPE.ORDER) {
            type = REFERENCE_SUBTAB.PACKING_REASON_TYPE_ORDER
        }
        if (reason = WAREHOUSE_PACKING_TYPE.COMBO) {
            type = REFERENCE_SUBTAB.PACKING_REASON_TYPE_COMBO
        }
        if (reason = WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) {
            type = REFERENCE_SUBTAB.PACKING_REASON_TYPE_NEW_PRODUCT
        }
        return type
    }
    return (
        <div className="w-full flex justify-between items-center px-4 py-4 border-b">
            <span className="font-medium text-llg">{t("packing_slip")}</span>
            <RadioGroup
                size="xs"
                disabled={data.data_packing_bill && data.data_packing_bill?.length > 0 ? true : false}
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