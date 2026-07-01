import classNames from "classnames";
import { OrderWarehouseModel } from "core-model";
import { MutipleSelectPurchaseOrderType } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";
interface IProps {
    item: OrderWarehouseModel
    context: any
}
export const ItemPurchaseSelect = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { dataSelect, setDataSelect } = useContext(context) as MutipleSelectPurchaseOrderType;
    const handleChange = (item) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x !== item));
        } else setDataSelect([...dataSelect, item]);
    }

    return (
        <div className={classNames('w-full border-b border-gray-100 justify-between flex flex-row p-3 hover:shadow-md group', { 'bg-blue-50': !!dataSelect.find((x) => x === item)! })}>
            <div className='flex flex-col  items-start'>
                <div className='w-full mb-[2px]'>
                    <span className='text-lmd font-medium text-black'>{item.code}</span>
                </div>
                <div className='flex flex-row items-center space-x-[66px]'>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={12} />
                        <span className='text-lxs'>{t('sort_created')}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={12} />
                        <span className='text-lxs'>{t('person_create')}: {item?.created_by?.fullname}</span>
                    </div>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={12} />
                        <span className='text-lxs'>{t('import_deadline')}: {moment(item.import_at).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>
            <CheckBox onChange={() => handleChange(item)} primary
                checked={!!dataSelect.find((x) => x === item)!}
                className="w-10 h-10 text-gray-200" />
        </div>
    )
})