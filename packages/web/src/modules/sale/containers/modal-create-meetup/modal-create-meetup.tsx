import { ContactModel, CustomerModel } from 'core-model';
import { useCreateMeetupContext } from 'core-modules';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { ItemContactView } from '../../components/item-contact-view';
import { ItemCustomerView } from '../../components/item-customer-view';
import { ContentCreateMeetup } from './content-create-meetup';

interface IProps {
    onCloseModal: () => void;
    contact?: ContactModel;
    customer?: CustomerModel;
}
export const ModalCreateMeetup = ({ onCloseModal, contact, customer }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { submit, submitPlan, data } = useCreateMeetupContext();

    const onSubmit = async () => {
        showLoading();
        const res = await submit();
        hideLoading()
        if (!res.Status) {
            if (data?.errorValidate)
                Toast(data?.errorValidate, "error")
            else
                Toast(res.message, "error")
        } else {
            onCloseModal()
            Toast(t("create_meetup_success"), "success")
        }
    }

    const onSubmitPlan = async () => {
        showLoading();
        const res = await submitPlan();
        console.log("res", res)
        hideLoading();
        if (!res.Status) {
            if (data?.errorValidate)
                Toast(t(data?.errorValidate), "error")
        }

    }

    return (
        <div className='flex flex-col relative w-[900px] h-[600px] rounded'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')}</span>
                    <button onClick={() => onCloseModal()}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='w-full h-full flex flex-col overflow-y-auto'>
                <div className='flex-none w-[880px] mt-[10px] mb-4 pl-4 pr-3'>
                    {contact &&
                        <ItemContactView item={contact} className='bg-blue-50 px-[14px] py-[10px]' />
                    }
                    {customer &&
                        <ItemCustomerView item={customer} className='bg-blue-50 px-[14px] py-[10px]' />
                    }
                </div>
                <ContentCreateMeetup />
            </div>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => onCloseModal()} />
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('button_plan') || ''}
                        iconLeft='save-outline'
                        onClick={onSubmitPlan}
                    />
                    <ButtonBase
                        template='ActionBlue'
                        size='xs'
                        iconLeft='save-outline'
                        label={t('button_save') || ''}
                        onClick={onSubmit}
                    />
                </div>
            </div>
        </div>
    );
};
