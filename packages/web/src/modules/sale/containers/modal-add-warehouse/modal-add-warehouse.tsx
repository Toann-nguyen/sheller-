import { useCreateOWarehouse } from 'core-modules';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import { ModalAddWarehouseBody } from './modal-add-warehouse-body';

interface IProps {
    onCloseModal: (value: boolean) => void;
}
export const ModalAddWarehouse = (props: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_create_warehouse' });
    const { onAddWarehouse, clearData } = useCreateOWarehouse();
    
    return (
        <div className='flex flex-col w-[900px] h-[564px] rounded'>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('label')}</span>
                <button onClick={() => {
                    props.onCloseModal(false)
                    clearData()
                }}>
                    <IconBase icon='close-outline' size={20} color={Colors.black} />
                </button>
            </div>
            <ModalAddWarehouseBody />
            <div className='flex flex-row justify-end items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100'>
                <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => {
                    props.onCloseModal(false)
                    clearData()
                }} />
                <ButtonBase
                    template='ActionBaseBorder'
                    size='xs'
                    label={t('button_save_warehouse') || ''}
                    onClick={() => {
                        onAddWarehouse();
                        props.onCloseModal(false);
                    }}
                />
            </div>
        </div>
    );
};
