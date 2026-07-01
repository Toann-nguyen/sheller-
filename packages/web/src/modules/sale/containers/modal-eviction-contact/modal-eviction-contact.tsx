import { Spin } from 'antd';
import classNames from 'classnames';
import { ContactModel } from 'core-model';
import { useAssignOneContactsContext } from 'core-modules';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { SelectEmployeeContainer3 } from 'web-container';
import { ItemContactView } from '../../components/item-contact-view';

interface IProps {
    onCloseModal: (value?: 'eviction' | 'eviction_assign') => void;
    item: ContactModel;
    template: 'eviction' | 'eviction_assign';
}
export const ModalEvictionContact = ({ onCloseModal, item, template }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact');
    const [reason, setReason] = useState('');
    const {
        isLoading,
        setLead, onSubmitRevoke,
        // reason, setReason,
        onSubmitRevokeAssign,
        onChangeListSalesSelected,
    } = useAssignOneContactsContext();

    useEffect(() => {
        setLead && setLead(item);
    }, []);

    const onClear = () => {
        setReason('');
        onCloseModal(undefined);
    }

    const onSubmit = async () => {
        if (!reason) {
            Toast(t("error_enter_reason_revoke"), "error")
            return
        }
        const res = await onSubmitRevoke({
            reason: reason,
        });
        if (!res.status) {
            Toast((res.message || ""), "error")
        } else {
            Toast((res.message || ""), "success")
            onCloseModal(undefined)
            onClear()
        }
    }

    const onSubmitAssign = async () => {
        const res = await onSubmitRevokeAssign();
        if (!res.status) {
            Toast(res.message || t(res.localMessage!) || t("revoke_assign_failed"), "error")
        } else {
            onCloseModal(undefined)
            Toast(res.message || t(res.localMessage!) || t("revoke_assign_success"), "success")
        }
    }

    return (
        <div
            className={classNames(
                'relative flex flex-col w-[900px]  rounded justify-between',
                { 'h-[594px]': template == 'eviction_assign' },
                { 'h-[492px]': template == 'eviction' }
            )}
        >
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>
                        {template == 'eviction' ? t('eviction_title_1') : t('eviction_title_2')}
                    </span>
                    <button onClick={() => onCloseModal(undefined)}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none h-[184px] w-[880px] pl-4 pr-3]'>
                <ItemContactView item={item} template='eviction' className='bg-blue-50 px-[14px] py-[10px]' />
            </div>
            {template == 'eviction' ? (
                <div className='flex-none h-[152px]'>
                    <div className='flex-none w-full h-8 mb-2'>
                        <div className='flex flex-row h-full w-full items-center bg-blue-50 justify-between px-4'>
                            <span className='text-llg text-black font-medium'>{t('reason_eviction')}</span>
                        </div>
                    </div>
                    <div className='flex-none h-[120px] px-4'>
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
                            type='contact'
                            title={t('eviction_assign_title')}
                            excludeId={item.care_by?.id}
                            assignActionType="assignOne"
                            callbackSelectedList={onChangeListSalesSelected}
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
                        label={(template == 'eviction' ? t('button_eviction') : t('button_assign')) || ''}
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
