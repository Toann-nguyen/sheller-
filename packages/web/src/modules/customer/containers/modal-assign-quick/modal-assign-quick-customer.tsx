import { Spin } from 'antd';
import { CustomerModel } from 'core-model';
import { useAssignOneCustomersContext } from 'core-modules';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { SelectEmployeeContainer3 } from 'web-container';
import { ItemCustomerView } from '../item-customer-view';
import './modal-assign-quick-customer.css';
interface IProps {
    onCloseModal: (value: boolean) => void;
    item: CustomerModel;
}
export const ModalAssignQuickCustomer = ({ onCloseModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_assign' });
    const [tC,] = useTranslation('customer', { keyPrefix: 'modal_assign' });

    const {
        setCustomers,
        onChangeListCustomerSelected,
        onSubmitAssign,
        isLoading
    } = useAssignOneCustomersContext();

    useEffect(() => {
        setCustomers && setCustomers(item);
    }, []);

    const onSubmit = async () => {
        const res = await onSubmitAssign();
        if (!res.status) {
            Toast(res.message || (t(res.localMessage!)) || t("assign_one_failed"), "error")
        } else {
            onCloseModal(false)
            Toast(res.message || t("assign_one_success"), "success")
        }
    }

    return (
        <div className='flex flex-col relative w-[900px] h-[594px] rounded justify-between'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{tC('assign_quick_customer')}</span>
                    <button onClick={() => onCloseModal(false)}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none p-4'>
                <ItemCustomerView item={item} className='bg-blue-50 px-[14px] py-[10px]' />
            </div>
            <div className='flex-none w-full h-[370px]'>
                <SelectEmployeeContainer3
                    type='customer'
                    title={tC('assign_customer')}
                    assignActionType='assignOne'
                    callbackSelectedList={onChangeListCustomerSelected}
                />
            </div>

            <div className=' w-full h-[60px] flex flex-row justify-end items-center  space-x-2 px-3   border-t-[1px] border-gray-100'>
                <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => onCloseModal(false)} />
                <ButtonBase
                    template='ActionBaseBorder'
                    size='xs'
                    label={t('button_save') || ''}
                    onClick={onSubmit}
                />
            </div>
            {isLoading &&
                <div className="min-w-[440px] w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-50
                                flex justify-center items-center flex-col"
                    style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                    <Spin />
                    <span>Loading...</span>
                </div>
            }
        </div>
    );
};
