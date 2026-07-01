import { Switch } from 'antd';
import { AddressPOSContextType } from 'core-modules';
import { IPOSCreate, PosAPI } from 'core-server';
import { useContext, useReducer } from 'react';
import { useTranslation } from 'react-i18next';
import { TextIcon } from 'src/based/components/common/text-icon';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, ButtonIcon, ImageView } from 'web-components';
interface IProps {
    item: IPOSCreate;
    context?: any;
}
export const ItemAddressPOS = ({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('address-pos');
    const { setItemUpdate, setCreate } = useContext(context) as AddressPOSContextType;
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onUpdate = () => {
        setItemUpdate(item)
        setCreate(true)
    }

    const onUpdateStatus = async () => {
        showLoading()
        let res = await PosAPI.updateAddressPOS(item.id, { ...item, is_active: item.is_active === 1 ? 0 : 1 })
        hideLoading();
        if (res.Status) {
            item.is_active = item.is_active === 1 ? 0 : 1;
            forceUpdate();
        }
    }

    return (
        <div className=' flex flex-row group pl-3 pr-2 hover:bg-gray-50 w-full '>
            <div className='flex w-full relative flex-row pt-[10px] py-[9px]'>
                <div className='flex flex-row w-1/2 space-x-2'>
                    <div className="w-[109px] h-14 rounded-sm items-center justify-center ">
                        {item.image_ids && item.image_ids.length > 0 ?
                            <ImageView id={item.image_ids[0]} className=' object-contain w-[100px] h-14' />
                            :
                            <img src={'/images/app/logo.png'} className=' object-contain w-[100px] h-14' />
                        }
                    </div>

                    <div className='flex flex-col space-y-1'>
                        <span className='font-medium text-llg'>{item.name}</span>
                        <span className='font-normal text-lmd'>
                            {item.address}
                        </span>
                        <div className='flex flex-row space-x-4'>
                            <TextIcon size='small' icon='clock-outline' label='Mở cửa: 08:00' />
                            <TextIcon size='small' icon='clock-outline' label='Đóng cửa: 20:00' />
                        </div>
                    </div>
                </div>
                <div className='flex w-1/2 flex-row items-center justify-between'>
                    <div>
                        {item.warehouse && item.warehouse?.length > 0 &&
                            <span className=' text-lmd text-gray-700 font-medium'>{t("is_warehouse")}</span>

                        }
                    </div>
                    <div className='flex flex-row items-center justify-center'>
                        <ButtonBase
                            template='ActionBlueOutline'
                            label='Cập nhật'
                            className='mr-[20px] invisible group-hover:visible'
                            onClick={onUpdate}
                        />
                        <div className='w-10 h-10 flex-none mr-3 '>
                            <div className='flex w-full h-full items-center justify-center hover:bg-gray-50 rounded-full'>
                                <Switch checked={item.is_active === 1 ? true : false} size='small'
                                    onChange={() => { onUpdateStatus() }} className='text-[12px]' />
                            </div>
                        </div>
                        <ButtonIcon icon='delete-outline' size='small' />
                    </div>
                </div>
            </div>
        </div>
    );
};
