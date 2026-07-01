import { useRequestCareOfflinesContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { ListSaleCareContact } from './list-sale-care-contact';
import { ListSaleCareCustomer } from './list-sale-care-customer';

interface IProps {
    onCloseModal: () => void;
}
export const ModalRequestCareOffline = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_request_care_offline' });
    const { data, onSubmit } = useRequestCareOfflinesContext();

    const onSubmitAction = async () => {
        showLoading();
        let res = await onSubmit();
        hideLoading();
        if (res?.Status) {
            Toast(res.Message || t("create_success"), "success");
            onCloseModal();
        } else {
            Toast(res?.Message, "error");
        }
    }
    return (
        <div className='flex flex-col rounded justify-between w-[900px] h-full'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')}</span>
                    <button onClick={() => { onCloseModal() }}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            {data?.contacts && data?.contacts.length > 0 &&
                <ListSaleCareContact />
            }
            {data?.customers && data?.customers.length > 0 &&
                <ListSaleCareCustomer />
            }

            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase label={t('cancel') || ''}
                        size='xs'
                        onClick={() => onCloseModal()} />
                    <ButtonBase label={t('done') || ''} onClick={onSubmitAction}
                        template='ActionBlueOutline' size='xs'
                    />
                </div>
            </div>
        </div>
    );
});
