import { useCreateImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, Toast } from "web-components";

interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalConfirmImport = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data, onSubmitStep } = useCreateImportWarehousesContext();

    const onSubmit = async () => {
        try {
            data!.isConfirmFinish = true;
            let res = await onSubmitStep();
            if (!res.status) {
                Toast(res.message || '', 'error');
            } else {
                Toast(res.message || '', 'success');
                onCloseModal(false)
            }
        } catch (e) {
        }
    }

    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[104px] w-full flex flex-col items-center justify-center'>
                <span className="text-llg font-medium text-gray-900">{t('modal_confirm_desc')}</span>
                <span className="text-llg font-medium text-gray-900">{t('modal_confirm_desc2')}</span>
            </div>
            <div className='flex-none h-[48px] w-full flex flex-row border-t border-gray-100'>
                <div className="w-1/2 flex justify-center items-center border-r border-gray-100">
                    <ButtonBase label={t('button_cancel') || ''} size='xs'
                        onClick={() => {
                            onCloseModal(false)
                            data!.isConfirmFinish = false;
                        }}
                    />
                </div>
                <div className='w-1/2 flex justify-center items-center'>
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('button_confirm') || ''}
                        onClick={onSubmit}
                    />
                </div>
            </div>
        </div>
    );
})