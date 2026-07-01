import { Tooltip } from 'antd';
import classNames from 'classnames';
import { formatDateString } from 'core-common';
import { CustomerModel, GENDER_TYPE, TrackerDetail } from 'core-model';
import { useCoreStores } from 'core-store';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { useStores } from 'web-store';

interface IProps {
    item: CustomerModel;
    context?: any;
    onAddToLayout: () => void;
}
export const ItemCustomerSmall = ({ item, onAddToLayout }: IProps) => {
    const { uiStore } = useStores()
    const [t, i18n, ready] = useTranslation('contact');
    const { cacheStore } = useCoreStores()
    let sourceStr;
    if (item.source) {
        let lst = cacheStore.sources.filter(x => item.source.includes(String(x.code)));
        sourceStr = lst.map(x => x.name).join(', ');
    }
    const returnToolTipOverLay = (item: TrackerDetail) => {
        return (
            <div className='p-3 text-lmd flex flex-col gap-3 text-gray-700'>
                <div className='flex flex-row items-center gap-2'>
                    <IconBase icon='tracker-outline' size={16} color={Colors.gray[700]} />
                    <span>{t("level_set")}: {item?.tracker_name}</span>
                </div>
                <div className='flex flex-row items-center gap-2'>
                    <IconBase icon='detail-1' size={16} color={Colors.gray[700]} />
                    <span>{t("current_level")}: {item.current_level?.short_name}</span>
                </div>
            </div>
        )
    }

    return (
        <div className='py-2.5 flex flex-col items-start'>
            <button onClick={onAddToLayout}
                className='flex flex-row space-x-2 items-center'
            >
                <span className='text-left text-llg flex-none font-medium text-gray-900 '>
                    {item.fullname}
                </span>
                <div className='text-left line-clamp-1'>
                    {item.trackers?.map((el, index) => (
                        <Tooltip
                            color='white'
                            overlay={() => returnToolTipOverLay(el)}>
                            <span key={index} className='text-llg font-medium text-blue-600'>
                                {index == 0 && " - "} {el.current_level?.short_name} {index < Number(item.trackers?.length) - 1 && ','}
                            </span>
                        </Tooltip>
                    ))}
                </div>
            </button>
            {item.callback_at && uiStore.viewSettingContact.schedule_a_call_back && (
                <div className={classNames(
                    "flex items-center space-x-1",
                    moment(item.callback_at).valueOf() > moment().valueOf() ? 'text-blue-600' : 'text-orange-400'
                )}>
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
                        className={classNames('text-md', {
                            'text-blue-600':
                                moment(item.callback_at).valueOf() > moment().valueOf()
                        })}
                    >
                        {t('recall')}:{' '}
                        {moment(item.callback_at).format('HH:mm DD/MM/YYYY')}
                    </span>
                </div>
            )}
            <div className='flex space-x-4 flex-row'>
                {uiStore.viewSettingContact.phone && item.phone_number && (
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='call-outline' size={16} />
                        <span className='text-lmd'>{item.phone_number}</span>
                    </div>
                )}
                {uiStore.viewSettingContact.email && item.email && (
                    <div className='flex flex-row items-center space-x-1 w-[230px] '>
                        <IconBase icon='mail-outline' size={16} />
                        <span className=' text-lmd  text-ellipsis overflow-hidden'>{item.email}</span>
                    </div>
                )}
            </div>
            {uiStore.viewSettingContact.created_at && <div className='flex flex-row items-center space-x-1'>
                <IconBase icon='clock-outline' size={16} />
                <span className=''>
                    {t('created_date')}: {formatDateString(item.created_at)}
                </span>
            </div>}
            {(item.source && item.source.length > 0 && sourceStr) && uiStore.viewSettingContact.source && (
                <div className='flex flex-row space-x-1 items-center '>
                    <IconBase icon='source-outline' size={12} color={Colors.gray[800]} />
                    <span className='font-normal text-xs text-gray-800'>
                        {t('source')}: {sourceStr}
                    </span>
                </div>
            )}
            {/* {uiStore.viewSettingContact.channel && item.channel && (
                <div className='flex flex-row space-x-1 items-center'>
                    <IconBase icon='channel-outline' size={12} color={Colors.gray[800]} />
                    <span className='font-normal text-xs text-gray-800'>{t('contact_channel')}: {item.channel}</span>
                </div>
            )} */}
            <div className='flex flex-row items-center gap-5'>
                {/* {uiStore.viewSettingContact.depot && item.owarehouse && (
                    <div className='flex flex-row'>
                        <div className='flex flex-row mr-11 space-x-1 items-center'>
                            <IconBase icon='database' size={12} color={Colors.gray[800]} />
                            <span className='font-normal text-xs text-gray-800'>{item.owarehouse.name}</span>
                        </div>
                    </div>
                )} */}
                {uiStore.viewSettingContact.tag && item?.tags && (
                    <div className='flex flex-row space-x-4 items-center flex-1'>
                        {item?.tags && item?.tags?.length > 0 && item?.tags?.slice(0, 2).map((tag, i) =>
                            <div key={i} className='flex flex-row space-x-1 items-center'>
                                <IconBase
                                    icon='tag-outline'
                                    size={12}
                                    color={tag.color}
                                />
                                <span style={{ color: tag.color }} className='font-normal text-xs text-gray-500'>{tag.name}</span>
                            </div>
                        )}
                        {item?.tags && item?.tags?.length >= 3 &&
                            <Tooltip overlay={() =>
                                <div className='flex flex-col gap-1'>
                                    {item.tags?.slice(2).map((tag, i) =>
                                        <div key={i} className='flex flex-row space-x-1 items-center'>
                                            <IconBase
                                                icon='tag-outline'
                                                size={12}
                                                color={Colors.white}
                                            />
                                            <span className='font-normal text-xs text-white'>{tag.name}</span>
                                        </div>
                                    )}
                                </div>
                            }>
                                <span className='text-blue-400 '>({item.tags.length - 2} {"more"})</span>
                            </Tooltip>
                        }
                    </div>
                )}
            </div>
            <div className='flex flex-row'>
                {uiStore.viewSettingContact.gender && Boolean(item.gender) && (
                    <div className='flex flex-row mr-7 space-x-1 items-center'>
                        <IconBase icon='gender-outline' size={12} color={Colors.gray[800]} />
                        <span className='font-normal text-xs text-gray-800'>
                            {t('gender')}:{' '}
                            {item.gender === GENDER_TYPE.FEAMALE && t('female')}
                            {item.gender === GENDER_TYPE.MALE && t('male')}
                            {item.gender === GENDER_TYPE.OTHER && t('other')}
                        </span>
                    </div>
                )}
                {uiStore.viewSettingContact.age && item.age_group && (
                    <div className='flex flex-row mr-[45px] space-x-1 items-center'>
                        <IconBase icon='age-outline' size={12} color={Colors.gray[800]} />
                        <span className='font-normal text-xs text-gray-800'>
                            {t('age')}: {item.age_group}
                        </span>
                    </div>
                )}
                {uiStore.viewSettingContact.place_of_residence && item.address && (
                    <div className='flex flex-row space-x-1 items-center'>
                        <IconBase icon='location-outline' size={12} color={Colors.gray[800]} />
                        <span className='font-normal text-xs text-gray-800'>{item.address}</span>
                    </div>
                )}

            </div>
            {uiStore.viewSettingContact.social_network && (item.acc_facebook_link || item.acc_line_link || item.acc_zalo_link) && (
                <div className='flex flex-row items-center space-x-[10px]'>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='social-outline' size={12} />
                        <span className='text-xs text-gray-800'>{t('social_network')}:</span>
                    </div>
                    <div className='flex flex-row items-center space-x-3'>
                        {item.acc_facebook_link &&
                            <IconBase icon='facebook-outline' size={14} />
                        }
                        {item.acc_line_link &&
                            <IconBase icon='line' size={14} />
                        }
                        {item.acc_zalo_link &&
                            <IconBase icon='zalo-outline' size={14} />
                        }
                    </div>
                </div>
            )}
            {/* <div className='flex w-full invisible group2-hover:visible bottom-0 right-0 items-center justify-end'>
                <ButtonIcon icon='takecare-outline' size='xxs' />
                <ButtonIcon icon='call-outline' size='xxs' />
                <ButtonIcon icon='mail-outline' size='xxs' />
                <ButtonIcon icon='handover-outline' size='xxs' onClick={() => setAssign(true)} />
                <Dropdown
                // menu={{
                //     items,
                //     selectable: true,
                //     defaultSelectedKeys: [eviction || 'eviction'],
                //     onClick: onSelectEviction
                // }}
                >
                    <div>
                        <ButtonIcon icon='recover-outline' size='xxs' />
                    </div>
                </Dropdown>
                <ButtonIcon icon='filter' size='xxs' />
                <ButtonIcon icon='edit-outline' size='xxs' />
                <ButtonIcon icon='more-2' size='xxs' />
            </div> */}
        </div>
    );
};
