
import { ImportWarehouseModel } from "core-model";
import { MultipleSelectImportBillType } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";
interface IProps {
    item: ImportWarehouseModel;
    context: any
}
export const ItemImportBill = observer(({ item, context }: IProps) => {
    const { dataSelect, setDataSelect } = useContext(context) as MultipleSelectImportBillType
    const [t, i18n, ready] = useTranslation("warehouse");
    const handleChange = (importBill) => {
        if (dataSelect.find((x) => x === importBill)) {
            setDataSelect(dataSelect.filter((x) => x !== importBill));
        } else setDataSelect([...dataSelect, importBill]);
    }
    return (
        <div className='flex flex-row justify-between px-4 border-b w-full py-2 gap-10'>
            <div className="flex-1">
                <span>{item.code}</span>
                <div className='flex flex-row items-center gap-10'>
                    <div className="space-x-1 flex-1">
                        <IconBase size={14} icon='clock-outline' />
                        <span>{t("order_created_at")} {moment(item.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                    <div className="flex-1">
                        <IconBase size={14} icon='profile-outline' />
                        <span> {t("created_by")}  {item.created_by?.fullname}</span>
                    </div>
                    <div className="flex-1">
                        <IconBase size={14} icon='clock-outline' />
                        <span> {t("import_deadline")} {item.import_at && moment(item.import_at).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>

            <div className="">
                <CheckBox onChange={() => handleChange(item)} primary
                    checked={!!dataSelect.find((x) => x === item)!}
                    className="w-10 h-10 text-gray-200"
                />
            </div>
        </div>
    )
})
