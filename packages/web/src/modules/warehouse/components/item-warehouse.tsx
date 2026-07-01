import { IWarehouseAddress } from 'core-model';
import { ListWarehousesContextType } from 'core-modules';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, ButtonIcon, IconBase, ImageView } from 'web-components';
interface IProps {
    item: IWarehouseAddress;
    context?: any;
}
export const ItemWarehouse = ({ item, context }: IProps) => {
    const [t] = useTranslation('warehouse', { keyPrefix: 'list_warehouse' });
    const { onRefresh, onUpdateDefault, onUpdateActive, setItemUpdate, setCreate } = useContext(context) as ListWarehousesContextType;

    const updateDefault = async () => {
        await onUpdateDefault(item.id, 1);
        onRefresh()
    }

    const updateActive = async () => {
        let value = item?.is_active === 1 ? 0 : 1;
        await onUpdateActive(item.id, value);
        onRefresh()
    }

    return (
        <div className=' flex flex-row group2 pl-3 pr-2 hover:bg-gray-50 w-full '>
            <div className='flex w-full relative flex-row pt-[10px] py-[9px]'>
                <div className='flex flex-row w-1/2 space-x-2'>
                    {item.image_ids && item.image_ids.length > 0 ?
                        <ImageView id={item.image_ids[0]} className='object-contain w-[106px] h-[60px]' />
                        :
                        <img src={'/images/logo.png'} className='w-[106px] h-[60px] object-cover' />
                    }
                    <div className='flex flex-col space-y-1'>
                        <span className='font-medium text-llg text-black'>{item.name}</span>
                        <span className='font-normal text-lmd'>
                            {item.address}
                        </span>
                        <div className='flex flex-row gap-2'>
                            <span className='text-lxs'>{t('sub_district')}: {item.ward?.name}</span>
                            <span className='text-lxs'>{t('district')}: {item.district?.name}</span>
                            <span className='text-lxs'>{t('city')}: {item.province?.name}</span>
                        </div>
                    </div>
                </div>
                <div className='flex w-1/2 flex-row items-center'>
                    <div className="flex-1 group2-hover:visible invisible">
                        <ButtonBase label={t('update')!} size='xs' template='ActionBaseBorder' onClick={() => {
                            setItemUpdate(item)
                            setCreate(true);
                        }} />
                    </div>
                    <div className="flex-1">
                        {item.is_default == 1 ?
                            <span className=' text-lmd text-blue-600 font-medium'>{t('default')}</span>
                            :
                            <button onClick={updateDefault}>
                                <span className=' text-lmd text-blue-400 font-medium underline underline-offset-2'>{t('set_default')}</span>
                            </button>
                        }
                    </div>
                    <div className='flex-1 flex flex-row items-center justify-end space-x-6'>
                        <button onClick={updateActive}>
                            {item?.is_active === 1 ?
                                <IconBase icon='switchon' size={'20px'} color={Colors.blue[600]} />
                                :
                                <IconBase icon='switchoff' size={'20px'} color={Colors.gray[200]} />
                            }
                        </button>
                        <ButtonIcon icon='delete-outline' size='medium' color={Colors.gray[200]} />
                    </div>
                </div>
            </div>
        </div>
    );
};
