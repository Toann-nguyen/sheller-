import { useCompanyDetailContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { IconBase, ImageView } from 'web-components';
import { ListAvatarUserCareAndContactPointCompany } from './list-avatar-user-care-and-contact-point-company';

interface IProps {
}

export const InformationCompanyDetail = observer(() => {

    const { dataDetail, dataCompanyDetailSumary } = useCompanyDetailContext();
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    function cleanString(input: string): string {
        let result = input.trim();

        if (result.endsWith(",")) {
            result = result.slice(0, -1);
        }

        return result;
    }
    return (
        <div className='flex flex-col w-full relative space-y-2 px-3 pt-3'>
            <span className='text-xl font-medium'>{dataDetail?.name} - {dataDetail?.tax_code}</span>
            <div className='flex flex-row space-x-2 py-3'>

                {
                    dataDetail?.image_ids && dataDetail?.image_ids?.length > 0 ?
                        <ImageView id={dataDetail?.image_ids?.[0]} className='w-[172px] h-[88px] object-cover border border-gray-100 rounded-sm' />
                        :
                        <div className="w-[172px] h-[88px] object-cover flex justify-center items-center p-3 border border-gray-100">
                            <img src={'/images/logo.png'} />
                        </div>
                }

                <div className='flex flex-col space-y-1.5'>
                    <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                        <IconBase icon='location-outline' size={16} color={"currentColor"} />
                        <span>{cleanString(dataDetail?.address || '')}, {dataDetail?.ward}, {dataDetail?.district}, {dataDetail?.province}</span>
                    </div>
                    <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                        <IconBase icon='call-outline' size={16} color={"currentColor"} />
                        <span>{dataDetail?.phone_number}</span>
                    </div>
                    <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                        <IconBase icon='mail-outline' size={16} color={"currentColor"} />
                        <span>{dataDetail?.email}</span>
                    </div>
                    <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                        <IconBase icon='website-outline' size={16} color={"currentColor"} />
                        <span>{dataDetail?.url}</span>
                    </div>
                    <div className='flex flex-row items-center space-x-8'>
                        {dataDetail?.representative && <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                            <IconBase icon='profile-outline' size={16} color={"currentColor"} />
                            <span>{dataDetail?.representative}</span>
                        </div>}
                        {dataDetail?.position && <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                            <IconBase icon='vali-outline' size={16} color={"currentColor"} />
                            <span>{dataDetail?.position}</span>
                        </div>}
                    </div>
                </div>
            </div>
            <div className='absolute right-3 bottom-0'>
                {
                    dataCompanyDetailSumary?.user_care?.length > 0 || dataCompanyDetailSumary?.contact_point?.length > 0 ? <ListAvatarUserCareAndContactPointCompany data={dataCompanyDetailSumary} /> : ''

                }
            </div>
        </div>
    );
});
