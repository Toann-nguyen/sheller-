import { Spin } from 'antd';
import classNames from 'classnames';
import { CustomerModel } from 'core-model';
import { useAssignOneCustomersContext } from 'core-modules';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { SelectEmployeeContainer3 } from 'web-container';
import { ItemCustomerView } from '../item-customer-view';
import './modal-eviction-customer.css';

interface IProps {
    onCloseModal: (value?: 'eviction' | 'eviction_assign') => void;
    item: CustomerModel;
    template: 'eviction' | 'eviction_assign';
}
export const ModalEvictionCustomer = ({ onCloseModal, item, template }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact');
    const [tC,] = useTranslation('customer', { keyPrefix: 'modal_assign' });
    const {
        isLoading,
        setCustomers, onSubmitRevoke,
        reason, setReason,
        onSubmitRevokeAssign,
        onChangeListCustomerSelected,
    } = useAssignOneCustomersContext();

    useEffect(() => {
        setCustomers && setCustomers(item);
    }, []);

    const onSubmit = async () => {
        const res = await onSubmitRevoke();
        if (!res.status) {
            Toast(res.message || (t(res.localMessage!)) || t("revoke_failed"), "error")
        } else {
            onCloseModal(undefined)
            Toast(res.message || t("revoke_success"), "success")
        }

    }

    const onSubmitAssign = async () => {
        const res = await onSubmitRevokeAssign();
        if (!res.status) {
            Toast(res.message || (t(res.localMessage!)) || t("revoke_assign_failed"), "error")
        } else {
            onCloseModal(undefined)
            Toast(res.message || t("revoke_assign_success"), "success")
        }
    }

    return (
        <div
            className={classNames(
                'relative flex flex-col w-[900px]  rounded justify-between',
                { 'h-[520px]': template == 'eviction_assign' },
                { 'h-[400px]': template == 'eviction' }
            )}
        >
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>
                        {template == 'eviction' ? tC('eviction_title_1') : t('eviction_title_2')}
                    </span>
                    <button onClick={() => onCloseModal(undefined)}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none px-4'>
                <ItemCustomerView item={item} template='eviction' className='bg-blue-50 px-[14px] py-[10px]' />
            </div>
            {template == 'eviction' ? (
                <div className='flex-none '>
                    <div className='flex-none w-full h-8 mb-2'>
                        <div className='flex flex-row h-full w-full items-center bg-blue-50 justify-between px-4'>
                            <span className='text-llg text-black font-medium'>{t('reason_eviction')}</span>
                        </div>
                    </div>
                    <div className='flex-none h-[120px] px-4 py-2'>
                        <div className='flex w-full h-full border-[1px]'>
                            <textarea
                                placeholder={t('reason_eviction_placeholder') || ''}
                                style={{ border: '1px' }}
                                className='w-full h-full pl-3 pt-[10px] outline-none text-md boder-[1px] border-gray-100'
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                            ></textarea>
                        </div>
                    </div>
                </div>
            ) : (
                <div className='flex-none h-[284px]'>
                    <div className='flex w-full h-full '>
                        <SelectEmployeeContainer3
                            type='customer'
                            title={tC('assign_customer')}
                            excludeId={item.care_by?.id}
                            assignActionType={"assignOne"}
                            callbackSelectedList={onChangeListCustomerSelected}
                        />
                    </div>
                </div>
            )}

            {/* */}
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => onCloseModal(undefined)} />
                    <ButtonBase
                        template='ActionBaseBorder'
                        size='xs'
                        label={(template == 'eviction' ? tC('button_eviction') : t('button_assign')) || ''}
                        onClick={template == 'eviction' ? onSubmit : onSubmitAssign}
                    />
                </div>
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
