import { Tooltip } from 'antd';
import classNames from 'classnames';
import { formatDateString } from 'core-common';
import { ContactModel } from 'core-model';
import { useCoreStores } from 'core-store';
import moment from 'moment';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { returnSouceString } from 'web-common';
import { IconBase } from 'web-components';
import '../containers/modal-assign-quick/modal-assign-quick.css';
interface IProps {
    item: ContactModel;
    className?: string;
    template?: 'assign' | 'eviction';
}
export const ItemContactView = ({ item, className, template }: IProps) => {
    const { cacheStore } = useCoreStores();
    const [t, i18n, ready] = useTranslation('contact');
    let warningTilte: any = undefined;
    if (!item.email) {
        warningTilte = t('email_not_found');
    }
    if (!item.phone_number) {
        warningTilte = t('phonenumber_not_found');
    }
    if (!item.email && !item.phone_number) {
        warningTilte = t('email_phonenumber_not_found');
    }

    const sourceStr = useMemo(() => {
        return returnSouceString(item, cacheStore.sources);
    }, [cacheStore, item])

    return (
        <div className={classNames('flex flex-col ' + className)}>
            <div className='w-full pr-3 flex flex-row justify-between'>
                <div className='space-x-1 flex flex-row items-center'>
                    <span className=' text-llg font-medium text-black '>
                        {item.fullname}
                    </span>
                    {item.latest_level_update_at &&
                        <span className=' text-md font-normal text-gray-900'>
                            ({formatDateString(item.latest_level_update_at)})
                        </span>
                    }
                    {warningTilte && (
                        <div className='items-center text-orange-400 flex'>
                            <IconBase icon='infor-outline' color={Colors.orange[400]} size='12px' />
                            <span>{warningTilte}</span>
                        </div>
                    )}
                </div>
                {item.callback_at && template == 'eviction' && (
                    <div className='flex items-center space-x-1 text-orange-400'>
                        <IconBase
                            icon='callback-outline'
                            size={16}
                            color={
                                moment(item.callback_at).valueOf() > moment().valueOf()
                                    ? Colors.blue[600]
                                    : Colors.orange[400]
                            }
                        />
                        <span
                            className={classNames('font-normal text-md', {
                                'text-blue-600':
                                    moment(item.callback_at).valueOf() > moment().valueOf()
                            })}
                        >
                            {t('recall')}: {moment(item.callback_at).format('HH:mm DD/MM/YYYY')}
                        </span>
                    </div>
                )}
            </div>
            <div className='w-full flex flex-row'>
                <div className=' w-1/2 pr-3 space-y-1'>
                    <div>
                        <div className='flex space-x-[50px]'>
                            {item.phone_number && (
                                <div className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='call-outline' size={16} />
                                    <span className='text-lmd'>{item.phone_number}</span>
                                </div>
                            )}
                            {item.email && (
                                <div className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='mail-outline' size={16} />
                                    <span className=''>{item.email}</span>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className='space-y-1'>
                        {item.product_name &&
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='product-outline' size={12} color={Colors.gray[800]} />
                                <span className='text-xs text-gray-800 line-clamp-1'>{item.product_name}</span>
                            </div>
                        }
                        <div className='flex flex-row space-x-7'>
                            {sourceStr && (
                                <div className='flex flex-row space-x-1 items-center '>
                                    <IconBase icon='source-outline' size={12} color={Colors.gray[800]} />
                                    <span className='font-normal text-xs text-gray-800'>
                                        {t('source')}: {sourceStr}
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className='flex flex-row'>

                        </div>
                        <div className='flex flex-row'>
                            {item.address &&
                                <div className='flex flex-row space-x-1 items-center'>
                                    <IconBase icon='location-outline' size={12} color={Colors.gray[800]} />
                                    <span className='font-normal text-xs text-gray-800'>{item.address}</span>
                                </div>
                            }
                        </div>
                    </div>
                </div>
                {/* {template == 'eviction' && */}
                <div className=''>
                    {item.latest_care_at && (
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='lastupdate-outline' size={16} />
                            <span className='font-normal text-md text-black'>
                                {t('last_time')}:{' '}
                                {formatDateString(item.latest_care_at)}
                            </span>
                        </div>
                    )}
                    <div className='flex flex-row items-center'>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='takecare-outline' size={16} />
                            <span className=' font-normal text-md text-black'>{item?.care_by?.fullname}</span>
                        </div>
                        <div className='flex flex-row items-center ml-[6px] space-x-[2px]'>
                            <IconBase icon='call-outline' size={12} />
                            <div className='flex flex-row '>
                                <span className='font-normal text-xs text-blue-600'>{item.email_count?.success}</span>
                                <span className='font-normal text-xs text-gray-800'>/{item.email_count?.total}</span>
                            </div>
                        </div>
                    </div>
                    {item.note &&
                        <div className='flex flex-row items-center space-x-[2px]'>
                            <IconBase icon='note-outline' size={12} />
                            <Tooltip title={item.note}>
                                <span className=' text-xs text-gray-800'>{item.note}</span>
                            </Tooltip>
                        </div>
                    }
                    {item.assign_at && item.assign_at != "0000-00-00 00:00:00" &&
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={16} />
                            <span className='font-normal text-md text-blue-400 underline'>
                                {t('hand_over_time')}:  {moment(item.assign_at).format('DD/MM/YYYY')}
                            </span>
                        </div>
                    }
                    {item.revoked_at && item.revoked_at != "0000-00-00 00:00:00" &&
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={16} />
                            <span className='font-normal text-md text-blue-400 underline'>
                                {t('eviction_time')}:  {moment(item.revoked_at).format('DD/MM/YYYY')}
                            </span>
                        </div>
                    }
                </div>
            </div>
        </div>
    );
};
