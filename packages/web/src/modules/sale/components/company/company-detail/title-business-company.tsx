import { useCompanyDetailContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { Toast } from 'web-components';

interface IProps {
}

export const TitleListBusinessCompanyDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const { onUpdateIndustryCompanyDetail } = useCompanyDetailContext();

    const onSubmit = async () => {
        showLoading()
        let response = await onUpdateIndustryCompanyDetail();
        if (response?.status) {
            Toast('Cập nhật thành công', 'success')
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
