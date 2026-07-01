import { REFERENCE_SUBTAB, TRANSFER_TYPE } from "core-model";
import { MutipleSelectTransferBillConctext, MutipleSelectTransferBillType, useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerCustom, IconBase, RadioGroup } from "web-components";

interface Iprops {
    onCloseModal: (value: boolean) => void;
}

export const HeaderTransition = observer(({ onCloseModal }: Iprops) => {
    const { data } = useCreateExportWarehousesContext()
    const { onRefresh, filter } = useContext(MutipleSelectTransferBillConctext) as MutipleSelectTransferBillType;
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'modal_transfer' });
    const dataCheckbox = [
        { value: TRANSFER_TYPE.PRODUCT, label: `${t("product")}` },
        { value: TRANSFER_TYPE.PACKAGE, label: `${t("package")}` }
    ]// radio checkbox header

    const convertToType = (reason) => {
        let type;
        if (reason = TRANSFER_TYPE.PRODUCT) {
            type = REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT
        }
        if (reason = TRANSFER_TYPE.PACKAGE) {
            type = REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE
        }
        return type
    }

    return (
        <div className="w-full flex justify-between items-center px-4 py-4 border-b">
            <span className="font-medium text-llg">{t("title")}</span>
            <RadioGroup
                size="xs"
                disabled={data.data_transfer && data.data_transfer?.length > 0 ? true : false}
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