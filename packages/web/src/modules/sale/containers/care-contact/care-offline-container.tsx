import {
    CareOfflineContactProvider,
    useCustomerDetailContext,
    useProviderCareOfflineContext
} from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, Toast } from 'web-components';
import { InfoBasicCareOfflineContainer } from './info-basic-care-offline-container';
import { MediaInCreateOffline } from './media-in-create-ofline';
import { NexActionOfflineContainer } from './next-action-container';

export const CareOfflineCustomerContainer = () => {
    const { detail } = useCustomerDetailContext();
    return (
        <CareOfflineContactProvider customer={detail}>
            <CareOffline />
        </CareOfflineContactProvider>
    );
};



const CareOffline = observer(() => {
    const { data, onCreateCareOffline } = useProviderCareOfflineContext();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_offline_contact' });
    const validate = () => {
        if (!data.time) {
            Toast(t("error_time"), 'error')
            return false;
        }
        if (!data.date) {
            Toast(t("error_date"), 'error')
            return false;
        }
        if (!data.address?.province) {
            Toast(t("error_select_address"), 'error')
            return false;
        }
        if (!data.address?.address) {
            Toast(t("error_enter_address"), 'error')
            return false;
        }
        if (!data.purpose) {
            Toast(t("error_purpose"), 'error')
            return false;
        }
        if (data.media.length === 0) {
            Toast(t("error_media"), 'error')
            return false;
        }
        if (!data.content_in_call) {
            Toast(t("error_content"), 'error')
            return false;
        }
        return true;
    }
    const onSubmit = async () => {
        try {
            if (!validate()) {
                return;
            }
            let resCare = await onCreateCareOffline();
            if (resCare.status) {
                Toast(t("care_offline_done"!), 'success')
            } else {
                Toast(resCare.message!, 'error')
            }
        } catch (error) {

        }
    }

    return (
        <div className='w-full p-3'>
            <InfoBasicCareOfflineContainer />
            <MediaInCreateOffline />
            <div className='pt-5 pb-3 font-medium'>{t("content_exchange")}</div>
            <textarea
                className='resize-none w-[100%] border h-[144px] focus:outline-none border-gray-100 px-3 py-2.5'
                placeholder={t('enter_conten_exchange')!}
                onChange={(describe) => (data!.content_in_call = describe.target.value)}
                value={data!.content_in_call || ""}
            />
            <NexActionOfflineContainer
                todo={data?.todo}
                setTodo={(value) => data!.todo = value}
                setTimeCallAgain={(value) => data!.care_data!.call_again_type = value}
                callAgainType={data?.care_data?.call_again_type} />

            <div className='border-t mt-3 border-gray-200 px-3 py-[10px] flex flex-row justify-end space-x-2'>
                <ButtonBase label={t('cancel')!} template='ActionBase' size='xs' />
                <ButtonBase onClick={() => { onSubmit() }} iconLeft='complete' label={t('send')!} template='ActionBlue' size='xs' />
            </div>
        </div>
    );
});
