
import { WarehousePackingBillModel } from "core-model";
import { MutipleSelectPackingBillForExportType } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";
interface IProps {
    item: WarehousePackingBillModel;
    context: any
}
export const ItemPackingBillSelect = observer(({ item, context }: IProps) => {
    const { dataSelect, setDataSelect } = useContext(context) as MutipleSelectPackingBillForExportType
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const handleChange = (PackingBillForExport) => {
        if (dataSelect.find((x) => x === PackingBillForExport)) {
            setDataSelect(dataSelect.filter((x) => x !== PackingBillForExport));
        } else setDataSelect([...dataSelect, PackingBillForExport]);
    }
    return (
        <div className='flex justify-between px-4 border-b w-full py-2'>
            <div >
                <span>{item.code}</span>
                <div className='flex space-x-14'>
                    <div className=" space-x-1">
                        <IconBase size={14} icon='clock-outline' />
                        <span>{t("created_at")} {moment(item.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                    <div >
                        <IconBase size={14} icon='profile-outline' />
                        <span> {t("person_create")}  {item.created_by?.fullname}</span>
                    </div>
                    <div >
                        <IconBase size={14} icon='clock-outline' />
                        <span> {t("packing_due_date")} {moment(item.due_date).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>

            <CheckBox onChange={() => handleChange(item)} primary
                checked={!!dataSelect.find((x) => x === item)!}
                className="w-10 h-10 text-gray-200" />
        </div>
    )
})
