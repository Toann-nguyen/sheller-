
import { TransferModel } from "core-model";
import { MutipleSelectTransferBillType } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";
interface IProps {
    item: TransferModel;
    context: any
}
export const ItemTransition = observer(({ item, context }: IProps) => {
    const { dataSelect, setDataSelect } = useContext(context) as MutipleSelectTransferBillType
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'modal_transfer' });
    const handleChange = (transferBill) => {
        if (dataSelect.find((x) => x === transferBill)) {
            setDataSelect(dataSelect.filter((x) => x !== transferBill));
        } else setDataSelect([...dataSelect, transferBill]);
    }
    return (
        <div className='flex justify-between px-4 border-b w-full py-2'>
            <div >
                <span>{item.code}</span>
                <div className='flex space-x-14'>
                    <div className=" space-x-1">
                        <IconBase size={14} icon='clock-outline' />
                        <span>{t("created")} {moment(item.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                    <div >
                        <IconBase size={14} icon='profile-outline' />
                        <span> {t("person_create")}  {item.created_by?.fullname}</span>
                    </div>
                    <div >
                        <IconBase size={14} icon='clock-outline' />
                        <span> {t("deliver")} {moment(item.due_date).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>

            <CheckBox onChange={() => handleChange(item)} primary
                checked={!!dataSelect.find((x) => x === item)!}
                className="w-10 h-10 text-gray-200" />
        </div>
    )
})
