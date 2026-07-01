import classNames from "classnames";
import { MultipleSelectPackageType } from "core-modules";
import { PackageWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase, ImageView } from "web-components";
interface IProps {
    item: PackageWarehouseModelExtend
    context: any
}
export const ItemPackageSelect = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { dataSelect, setDataSelect } = useContext(context) as MultipleSelectPackageType;
    const handleChange = (item) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x !== item));
        } else setDataSelect([...dataSelect, item]);
    }

    return (
        <div className={classNames('w-full border-b border-gray-100 space-y-1 flex flex-col px-4 py-2 hover:shadow-md group', { 'bg-blue-50': !!dataSelect.find((x) => x === item)! })}>
            <div className='flex flex-row items-end space-x-1'>
                <span className='text-lmd font-medium text-black'>{item.package_code}</span>
            </div>
            <div className='flex flex-row items-center'>
                <div className="flex flex-col space-y-1 flex-1">
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='profile-outline' size={12} />
                        <span className='text-lxs text-gray-700'>{t('receiver')}: {item.shipping_address?.name}</span>
                    </div>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='call-outline' size={12} />
                        <span className='text-lxs text-gray-700'>{t("phone")}: {item.shipping_address?.phone_number}</span>
                    </div>
                    <div className='flex flex-row items-start space-x-1'>
                        <IconBase icon='location-outline' size={12} />
                        <span className='text-lxs text-gray-700'>{t('address')}: {item.shipping_address?.address} {item.shipping_address?.ward} {item.shipping_address?.district} {item.shipping_address?.province}</span>
                    </div>
                </div>
                <div className="flex flex-col space-y-1 flex-[0.5]">
                    <div className='flex flex-row items-center space-x-2'>
                        <span className='text-lxs text-gray-700'>{t("order")}</span>
                        <span className='text-lxs text-gray-700'>#{item.order_info?.code}</span>
                    </div>
                    <div className='flex flex-row items-center space-x-2'>
                        <span className='text-lxs text-gray-700'>{t("transport_code_shipping")}</span>
                        <span className='text-lxs text-gray-700'>{item.transport_code}</span>
                    </div>
                </div>
                <div className="flex flex-col flex-[0.5] items-center justify-center]">
                    {item?.ship_vendor?.image_ids && item?.ship_vendor?.image_ids.length > 0 ?
                        <ImageView id={item?.ship_vendor?.image_ids[0]} className="w-[60px] h-4" />
                        :
                        <img className="w-[60px] h-4 border object-cover"
                            src="/images/logo.png"
                        />
                    }
                </div>

                <CheckBox onChange={() => handleChange(item)} primary
                    checked={!!dataSelect.find((x) => x === item)!}
                    className="w-10 h-10 text-gray-200" />
            </div>
        </div>
    )
})