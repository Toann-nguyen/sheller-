import { Spin } from 'antd';
import { ContactModel } from 'core-model';
import { useAssignOneContactsContext } from 'core-modules';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { SelectEmployeeContainer3 } from 'web-container';
import { ItemContactView } from '../../components/item-contact-view';

interface IProps {
    onCloseModal: (value: boolean) => void;
    item: ContactModel;
}
export const ModalAssignQuick = ({ onCloseModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_assign' });
    const {
        setLead,
        onChangeListSalesSelected,
        onSubmitAssign,
        isLoading
    } = useAssignOneContactsContext();

    useEffect(() => {
        setLead && setLead(item);
    }, []);

    const onSubmit = async () => {
        const res = await onSubmitAssign();
        if (!res.status) {
            Toast(res.message || t(res.localMessage!) || t("assign_one_failed"), "error")
        } else {
            onCloseModal(false)
            Toast(res.message || t("assign_one_success"), "success")
        }
    }

    return (
        <div className='flex flex-col relative w-[900px] h-[594px] rounded justify-between'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('assign_quick')}</span>
                    <button onClick={() => onCloseModal(false)}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none h-[184px] w-[880px] mt-[10px] mb-3 pl-4 pr-3]'>
                <ItemContactView item={item} className='bg-blue-50 px-[14px] py-[10px]' />
            </div>
            <div className='flex-none w-full h-[285px]'>
                <SelectEmployeeContainer3
                    type='contact'
                    title={t('assign_contact')}
                    assignActionType="assignOne"
                    callbackSelectedList={onChangeListSalesSelected}
                />
            </div>
            {/* Khi có API gọi lấy người đã bàn giao thì cần gửi thêm employeeSelectedID qua SelectEmployeeContainer2 */}
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => onCloseModal(false)} />
                    <ButtonBase
                        template='ActionBlue'
                        size='xs'
                        label={t('button_save') || ''}
                        onClick={onSubmit}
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
