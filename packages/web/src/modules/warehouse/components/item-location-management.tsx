import { Switch } from 'antd';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { WarehouseLocationModel } from 'core-model';
import { LocationManagementContextType } from 'core-modules';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, ImageView } from 'web-components';

interface IProps {
    item: WarehouseLocationModel;
    context: any;
}

export const ItemLocationManagement = ({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'location_management' });
    const { setItemUpdate, setCreate, onUpdateActive, onRefresh } = useContext(context) as LocationManagementContextType;

    const onUpdate = () => {
        setItemUpdate(item)
        setCreate(true);
    }

    const updateActive = async () => {
        let value = item?.is_active === 1 ? 0 : 1;
        await onUpdateActive(item.id, value);
    }

    return (
        <div className='w-full flex flex-row py-[9px] pl-3 pr-2 group hover:bg-gray-50'>
            <div className='w-1/2 flex flex-row space-x-2'>
                {item.image_ids && item.image_ids.length > 0 ?
                    <ImageView id={item.image_ids[0]} className='object-contain w-[107px] h-[60px]' />
                    :
                    <img src={'/images/logo.png'} className='w-[107px] h-[60px] object-cover' />
                }
                <div className='w-full space-y-1 flex flex-col'>
                    <span className='font-medium text-llg text-black'>{item?.name} ({item?.coordinates})</span>
                    <span className='font-normal text-lmd'>{item?.description}</span>
                </div>
            </div>
            <div className='w-1/2 flex flex-row justify-between items-center'>
                <span className='font-medium text-lmd text-gray-900'>{item.warehouse?.name}</span>
                <span className='text-lmd'>{item.warehouse?.address}</span>
                <div className='flex flex-row items-center justify-center'>
                    {checkPermission(GroupCodeKey.warehouseBlock)?.find(x => x === PermissionShortKey.update) &&
                        <ButtonBase
                            template='ActionBlueOutline'
                            label='Cập nhật'
                            className='mr-[22px] invisible group-hover:visible'
                            size='small'
                            onClick={onUpdate}
                        />
                    }
                    <div className='w-10 h-10 flex-none mr-3 '>
                        {checkPermission(GroupCodeKey.warehouseBlock)?.find(x => x === PermissionShortKey.update) &&
                            <div className='flex w-full h-full items-center justify-center hover:bg-gray-50 rounded-full'>
                                <Switch size='small' onClick={updateActive} className='text-[12px]' defaultChecked={item.is_active == 1 ? true : false} />
                            </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};
