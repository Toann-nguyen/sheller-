import { useVendorDetailContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { Toast } from 'web-components';

interface IProps {
}

export const TitleListBussinessInVendor = observer(() => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });
    const { onUpdateIndustryVendorDetail } = useVendorDetailContext();

    const onSubmit = async () => {
        showLoading()
        let response = await onUpdateIndustryVendorDetail();
        if (response?.status) {
            Toast(response.message, 'success')
        } else {
            Toast(response.message, 'error')
        }
        hideLoading()
    }
    return (
        <div className='flex flex-row w-full h-10 items-center font-medium border-b bg-gray-50'>
            <span className='w-[110px] px-3 flex-none'>{t("code")}</span>
            <span className='w-[100%] px-3'>{t("career")}</span>
            <button
                className='w-[55px] flex-none mx-3 text-lmd font-medium text-blue-600 cursor-pointer'
                onClick={() => onSubmit()}
            >
                <span>Cập nhật</span>
            </button>
        </div>
    );
});
