import { Switch } from 'antd';
import classNames from 'classnames';
import { ShippingVendorAccountModel } from 'core-model';
import { ShippingAccountContextType } from 'core-modules';
import { ShippingAPI } from 'core-server';
import { useContext, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, CheckBox, IconBase, ImageView, Toast } from 'web-components';
interface IProps {
    item: ShippingVendorAccountModel;
    context?: any;
}
export const ItemShipping = ({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null);
    const { dataView, dataSelect, onRefresh, setItemUpdate, setDataSelect, setCreate, onDelete } = useContext(
        context
    ) as ShippingAccountContextType;
    const [t, i18n, ready] = useTranslation('shipping');
    const onSelectItem = (item: any) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x !== item));
        } else setDataSelect([...dataSelect, item]);
    };

    const handleChangeStatus = async (item) => {
        let param = {
            is_active: true
        }
        if (item.is_active) {
            param.is_active = false
        }
        const res = await ShippingAPI.updateShipVendorAccount(item.id, param)
        if (res.Status) {
            Toast(t("update_success"), 'success');
            onRefresh();
        } else {
            Toast(res.Message, 'error');
        }
    }

    let isHidden = dataView.length > 0;
    return (
        <div
            ref={divRef}
            className={classNames(' flex flex-row group2 pl-3', { ' w-[440px]': isHidden }, { ' w-full': !isHidden })}
        >
            {isHidden ? (
                <div className='pt-2 flex flex-col items-start'>1111</div>
            ) : (
                <>
                    <div className='flex w-full relative flex-row pt-[10px] pb-2'>
                        <div className='w-3/5 flex flex-row'>
                            <div className='w-1/2 flex flex-col'>
                                <span className='text-llg font-medium text-black'>{item.meta_data?.account_name} {item.ship_vendor_phone_number}</span>{' '}
                                <div className='flex flex-row w-full h-full items-center space-x-1'>
                                    <IconBase icon='clock-outline' size={12} color={Colors.black} />
                                    <span className='text-gray-500 line-clamp-1' style={{ wordBreak: 'break-all' }}>
                                        {item.created_at}
                                    </span>
                                </div>
                            </div>
                            <div className='w-1/2 flex flex-row  items-center justify-center h-full space-x-1'>
                                <div className='flex-none w-[46px]'>
                                    {item?.ship_vendor?.image_ids && item?.ship_vendor?.image_ids.length > 0 ?
                                        <ImageView id={item?.ship_vendor?.image_ids[0]} className="w-[46px] h-[15px]" />
                                        :
                                        null
                                    }
                                </div>
                                <span className='text-gray-700 line-clamp-1' style={{ wordBreak: 'break-all' }}>
                                    {item.name}
                                </span>
                            </div>
                        </div>
                        <div className='flex w-2/5 flex-row items-center'>
                            <div className='flex w-1/2  items-center justify-center invisible group2-hover:visible'>
                                <ButtonBase
                                    iconLeft='describe-outline'
                                    label={t('edit') || ''}
                                    onClick={() => {
                                        setCreate(true),
                                            setItemUpdate && setItemUpdate(item);
                                    }}
                                />
                            </div>
                            <div className='flex w-1/2 items-center justify-between px-4'>
                                <CheckBox
                                    checked={!!dataSelect.find((x) => x === item)!}
                                    onChange={() => onSelectItem(item)}
                                />
                                <div className='w-10 h-10 flex-none '>
                                    <div className='flex w-full h-full items-center justify-center hover:bg-gray-50 rounded-full'>
                                        <Switch
                                            className='text-[12px]'
                                            defaultChecked={item.is_active}
                                            onChange={() => { handleChangeStatus(item) }}
                                            size='small'
                                        />
                                    </div>
                                </div>
                                <button className='text-gray-200 hover:text-red-400' onClick={() => onDelete && onDelete(item)}>
                                    <IconBase icon='delete-outline' size={20} color='currentColor' />
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};
