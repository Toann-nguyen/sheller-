import classNames from "classnames";
import { MutipleSelectPurchaseOrderType } from "core-modules";
import { IOrder } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";
interface IProps {
    item: IOrder
    context: any
}
export const ItemOrderSelect = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { dataSelect, setDataSelect } = useContext(context) as MutipleSelectPurchaseOrderType;
    const handleChange = (item) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x !== item));
        } else setDataSelect([...dataSelect, item]);
    }

    return (
        <div className={classNames('w-full border-b border-gray-100 space-y-1 flex flex-col px-4 py-2 hover:shadow-md group', { 'bg-blue-50': !!dataSelect.find((x) => x === item)! })}>
            <div className='flex flex-row items-end space-x-1'>
                <span className='text-lmd font-medium text-black'>#{item.code}</span>
                <span className='text-lxs font-normal text-gray-500'>({moment(item.created_at).format('DD/MM/YYYY')})</span>
            </div>
            <div className='flex flex-row items-center'>
                <div className="flex flex-col space-y-1 flex-1">
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='profile-outline' size={12} />
                        <span className='text-lxs text-gray-700'>{t('receiver')}: {item.buyer_name}</span>
                    </div>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='call-outline' size={12} />
                        <span className='text-lxs text-gray-700'>SDT: {item.buyer_phone_number}</span>
                    </div>
                    <div className='flex flex-row items-start space-x-1'>
                        <IconBase icon='location-outline' size={12} />
                        <span className='text-lxs text-gray-700'>{t('address')}: {item.buyer_address}</span>
                    </div>
                </div>

                <CheckBox onChange={() => handleChange(item)} primary
                    checked={!!dataSelect.find((x) => x === item)!}
                    className="w-10 h-10 text-gray-200" />
            </div>
        </div>
    )
})