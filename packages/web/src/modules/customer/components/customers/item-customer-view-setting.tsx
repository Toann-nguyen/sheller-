import { ViewSettingContactModel } from 'core-model';
import { useTranslation } from 'react-i18next';
import { TextIconMedium, TextIconSmall } from 'src/modules/sale/components/text-icon';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
interface IProps {
    stateSetting: ViewSettingContactModel;
}
const ItemCustomerViewSetting = ({ stateSetting }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_setting_view' });
    return (
        <div className='w-full border border-gray-100 flex flex-row'>
            <div className='w-10'>
                <div className='w-10 h-10 flex-none flex justify-center items-center'>
                    <IconBase icon='square' size={12} color={Colors.black} />
                </div>
            </div>
            <div className='w-full py-[10px] pr-3 space-y-1 '>
                <div className='w-full flex flex-row justify-between'>
                    <div className='space-x-1'>
                        <span className='font-medium text-llg'>Nguyen Trung Nghia</span>
                        <span className='font-normal text-md text-gray-900'>(12/12/2022)</span>
                    </div>
                    {stateSetting.schedule_a_call_back && (
                        <div className='flex flex-row space-x-1 justify-center items-center'>
                            <IconBase icon='callback-outline' size={16} color={Colors.orange[400]} />
                            <span className='font-normal text-md text-orange-400'>
                                {t('call_back')}: 09:21 10/02/2023
                            </span>
                        </div>
                    )}
                </div>
                <div className='w-full flex flex-row'>
                    <div className='w-1/2 space-y-1 pr-[2px]'>
                        <div className='flex flex-col items-start'>
                            <div className='flex flex-row space-x-[54px]'>
                                <TextIconMedium icon='call-outline' label='0987654321' />
                                <TextIconMedium icon='mail-outline' label='nghiatran@ows.com.vn' />
                            </div>
                            <TextIconMedium icon='clock-outline' label={t('production') + ': 17/02/2022'} />
                        </div>
                        <div className='flex flex-col space-y-[6px]'>

                            {(stateSetting.source || stateSetting.channel) && (
                                <div className='flex flex-row space-x-[29px]'>
                                    {stateSetting.source && (
                                        <TextIconSmall icon='source-outline' label={t('source') + ': Facebook'} />
                                    )}
                                    {stateSetting.channel && (
                                        <TextIconSmall icon='channel-outline' label={t('contact_channel') + ': Ows'} />
                                    )}
                                </div>
                            )}
                            {(stateSetting.depot || stateSetting.tag) && (
                                <div className='flex flex-row space-x-11'>
                                    {stateSetting.depot && <TextIconSmall icon='database' label='Kho tổng' />}
                                    {stateSetting.tag && (
                                        <div className='flex flex-row space-x-[27px]'>
                                            <TextIconSmall
                                                icon='tag-outline'
                                                label='Quê Hà Nội'
                                                color={Colors.purple[300]}
                                            />
                                            <TextIconSmall
                                                icon='tag-outline'
                                                label='Sinh viên'
                                                color={Colors.blue[400]}
                                            />
                                        </div>
                                    )}
                                </div>
                            )}
                            {(stateSetting.gender || stateSetting.age || stateSetting.place_of_residence) && (
                                <div className='flex flex-row space-x-7'>
                                    {stateSetting.gender && (
                                        <TextIconSmall icon='gender-outline' label={t('gender') + ': Nữ'} />
                                    )}
                                    <div className='flex flex-row space-x-[45px]'>
                                        {stateSetting.age && (
                                            <TextIconSmall icon='age-outline' label={t('age') + ': 32'} />
                                        )}
                                        {stateSetting.place_of_residence && (
                                            <TextIconSmall icon='location-outline' label='Nơi sống' />
                                        )}
                                    </div>
                                </div>
                            )}
                            {stateSetting.social_network && (
                                <div className='flex flex-row space-x-[10px]'>
                                    <TextIconSmall icon='social-outline' label={t('social_network') + ':'} />
                                    <div className='flex flex-row space-x-3'>
                                        <IconBase icon='facebook-outline' size={14} />
                                        <IconBase icon='zalo-outline' size={14} />
                                        <IconBase icon='line' size={14} />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className='w-1/2 flex-none flex flex-col items-start'>
                        {stateSetting.after_care && (
                            <TextIconMedium icon='lastupdate-outline' label={t('last_time') + ': 21/12/2022'} />
                        )}
                        <div className='flex flex-row space-x-2 justify-center items-center'>
                            {stateSetting.careBy &&
                                <TextIconMedium icon='takecare-outline' label='hongnt2' />
                            }
                            <div className='flex flex-row space-x-[15px]'>
                                {stateSetting.number_of_calls && (
                                    <div className='flex flex-row space-x-[2px]'>
                                        <IconBase icon='call-outline' size={12} />
                                        <div className='flex flex-row'>
                                            <span className='font-normal text-lxs text-blue-600'>10</span>
                                            <span className='font-normal text-lxs text-gray-700'>/13</span>
                                        </div>
                                    </div>
                                )}
                                {stateSetting.number_of_mail && (
                                    <div className='flex flex-row space-x-[2px]'>
                                        <IconBase icon='mail-outline' size={12} />
                                        <div className='flex flex-row'>
                                            <span className='font-normal text-lxs text-blue-600'>5</span>
                                            <span className='font-normal text-lxs text-gray-700'>/2</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        {stateSetting.note &&
                            <div className='flex flex-row space-x-2 justify-center items-center'>
                                <IconBase icon='note-outline' size={12} />
                                <span className='font-normal text-lxs text-gray-700'>Note</span>
                            </div>
                        }
                        {stateSetting.hand_over && (
                            <TextIconMedium
                                icon='clock-outline'
                                label={t('hand_over') + ': 19/12/2022'}
                                className=' underline text-blue-400'
                            />
                        )}
                        {stateSetting.recall && (
                            <TextIconMedium
                                icon='clock-outline'
                                label={t('recall') + ': 21/12/2022'}
                                className=' underline text-blue-400'
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemCustomerViewSetting;
