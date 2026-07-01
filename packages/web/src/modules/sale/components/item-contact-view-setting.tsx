import { ViewSettingContactModel } from 'core-model';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { BageCustom, IconBase } from 'web-components';
import { TextIconMedium, TextIconSmall } from './text-icon';
interface IProps {
    stateSetting: ViewSettingContactModel;
}
const ItemContactViewSetting = ({ stateSetting }: IProps) => {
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
                        <span className='font-medium text-llg'>Nguyen Trung Nghia </span>
                        <span className='font-normal text-md text-blue-600'> - L1, KHM, l2.1</span>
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
                    <div className='w-1/3 flex flex-col items-start gap-1.5'>
                        {stateSetting.phone &&
                            <TextIconMedium icon='call-outline' label='0987654321' />
                        }
                        {stateSetting.email &&
                            <TextIconMedium icon='mail-outline' label='nghiatran@ows.com.vn' />
                        }
                        {stateSetting.address &&
                            <TextIconSmall
                                icon='location-outline'
                                label='Địa chỉ: Số 28 đường Hoàng Mai, Tổ 33 Phường Hoàng Văn Thụ, quận Hoàng Mai, ...'
                            />
                        }
                        <div className='flex flex-row gap-5'>
                            {stateSetting.birthDay &&
                                <TextIconSmall
                                    icon='birthday-outline'
                                    label='Sinh nhật: 01/01/1992'
                                />
                            }
                            {stateSetting.gender &&
                                <TextIconSmall
                                    icon='gender-outline'
                                    label='Giới tính: Nam'
                                />
                            }
                        </div>
                        {stateSetting.place_of_residence &&
                            <TextIconSmall
                                icon='location-outline'
                                label='Nơi sống: Việt Nam'
                            />
                        }
                        {stateSetting.social_network && (
                            <div className='flex flex-row space-x-[10px]'>
                                <TextIconSmall icon='social-outline' label={t('social_network') + ':'} />
                                <div className='flex flex-row space-x-3'>
                                    <IconBase icon='facebook-outline' size={14} />
                                    <IconBase icon='zalo-outline' size={14} />
                                    <IconBase icon='line-outline' size={14} />
                                </div>
                            </div>
                        )}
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
                    <div className='w-1/3 flex-none flex flex-col items-start gap-2'>
                        {stateSetting.careBy &&
                            <TextIconMedium icon='takecare-outline' label='Nguyễn Doãn Minh Giang' />
                        }
                        <div className='flex flex-col gap-1.5 items-start'>
                            <div className='flex flex-row gap-5'>
                                {stateSetting.number_of_calls && (
                                    <div className='flex flex-row space-x-[2px] items-center'>
                                        <IconBase icon='call-outline' size={16} />
                                        <div className='flex flex-row'>
                                            <span className='font-normal text-md text-blue-600'>10</span>
                                            <span className='font-normal text-md text-gray-700'>/13</span>
                                        </div>
                                    </div>
                                )}
                                {stateSetting.number_of_mail && (
                                    <div className='flex flex-row space-x-[2px] items-center'>
                                        <IconBase icon='mail-outline' size={16} />
                                        <div className='flex flex-row'>
                                            <span className='font-normal text-md text-blue-600'>5</span>
                                            <span className='font-normal text-md text-gray-700'>/2</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                            {stateSetting.after_care && (
                                <TextIconMedium icon='lastupdate-outline' label={t('last_time') + ': 21/12/2022'} />
                            )}
                            {stateSetting.created_at &&
                                <TextIconMedium icon='clock-outline' label={t('production') + ': 17/02/2022'} />
                            }
                            {stateSetting.hand_over && (
                                <TextIconMedium
                                    icon='clock-outline'
                                    label={t('hand_over') + ': 19/12/2022'}
                                    className=' text-gray-500'
                                />
                            )}
                            {stateSetting.recall && (
                                <TextIconMedium
                                    icon='clock-outline'
                                    label={t('recall') + ': 21/12/2022'}
                                    className=' text-gray-500'
                                />
                            )}
                        </div>
                    </div>
                    <div className=' w-1/3 text-lmd flex flex-col gap-1.5 text-gray-700'>
                        {stateSetting.note && <>
                            <div className='flex flex-row space-x-2 '>
                                <BageCustom
                                    quantity={10}
                                    variant='red'
                                    position='left'
                                >
                                    <IconBase icon='note-outline' size={16} color={Colors.gray[700]} />
                                </BageCustom>
                                <span>Note</span>
                            </div>
                            <div className='flex flex-row space-x-2 pl-10'>
                                <li>{"Đang quan tâm giải pháp A"}</li>
                            </div>
                        </>}
                        {stateSetting.depot && (
                            <div className='flex flex-row space-x-1 items-center'>
                                <IconBase icon='database' size={16} color={Colors.gray[500]} />
                                <span className='font-normal text-gray-500'>{"Kho contact: Contact tổng"}</span>
                            </div>
                        )}
                        {stateSetting.source && (
                            <div className='flex flex-row space-x-1 items-center '>
                                <IconBase
                                    icon='source-outline'
                                    size={16}
                                    color={Colors.gray[500]}
                                />
                                <span className='font-normal text-gray-500'>
                                    {"Nguồn: Tìm kiếm khách hàng qua KOLs"}
                                </span>
                            </div>
                        )}
                        {stateSetting.channel && (
                            <div className='flex flex-row space-x-1 items-center'>
                                <IconBase
                                    icon='channel-outline'
                                    size={16}
                                    color={Colors.gray[500]}
                                />
                                <span className='font-normal text-gray-500'>
                                    {"Kênh contact: Ows"}
                                </span>
                            </div>
                        )}
                        {stateSetting.created_by_name && (
                            <div className='flex flex-row space-x-1 items-center'>
                                <IconBase
                                    icon='profile-outline'
                                    size={16}
                                    color={Colors.gray[500]}
                                />
                                <span className='font-normal text-gray-500'>
                                    {"Người tạo: Nguyễn Văn A"}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div >
    );
};

export default ItemContactViewSetting;
