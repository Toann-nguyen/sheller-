import classNames from 'classnames';
import { TypeAddressMeetup } from 'core-model';
import { useCreateAddressMeetup } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { AddTypeCoffeeRestaurant } from './add-type-coffee_restaurant';
import { AddTypeHome } from './add-type-home-office-other';
import "./modal-meetup-add-address.css";
import { TypeAddress } from './type-address';
interface IProps {
    onCloseModal: () => void;
    fetchData: () => void
    customer_id: any
    lead_id: any
    setItemUpdateAddress: (value: any) => void;
    itemUpdateAddress: any
}
export const ModalMeetupAddAddress = observer(({ onCloseModal, customer_id, lead_id, fetchData, setItemUpdateAddress, itemUpdateAddress }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'add_address' });
    const { data, onSubmitAddress, onSubmitAddressRestaurant, } = useCreateAddressMeetup();

    const onSubmit = async () => {
        if (data.type !== TypeAddressMeetup.COFFEE_RESTAURANT) {
            const res = await onSubmitAddress!(customer_id, lead_id);
            if (!res.Status) {
                Toast(res.Message, "error")
            } else {
                fetchData()
                onClose()
                Toast(res.Message, "success")
            }
        } else {
            const ress = await onSubmitAddressRestaurant!(customer_id, lead_id);
            if (!ress.Status) {
                Toast(ress.Message, "error")
            } else {
                fetchData()
                onClose()
                Toast(ress.Message, "success")
            }
        }
    }
    const onClose = () => {
        onCloseModal();
        setItemUpdateAddress(undefined)
    }


    return (
        <div className='flex flex-col relative w-[900px] h-[600px] rounded'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                    <span className={classNames('text-llg text-black font-medium',)} >
                        {itemUpdateAddress ? t('update_address') : t('title')}
                    </span>
                    <button onClick={() => onClose()}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='w-full h-full flex flex-col overflow-y-auto px-4 py-3'>
                <TypeAddress />
                {(data.type === TypeAddressMeetup.HOME || data.type === TypeAddressMeetup.OFFICE || data.type === TypeAddressMeetup.OTHER) &&
                    <AddTypeHome />
                }
                {data.type === TypeAddressMeetup.COFFEE_RESTAURANT &&
                    <AddTypeCoffeeRestaurant />
                }
            </div>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => onClose()} />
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
});
