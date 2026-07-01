import { ProductAPI } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, Toast } from "web-components";

interface IProps {
    setCloseModal: (value: boolean) => void;
    item: any
    onRefresh: () => void
}

export const ModalSetDefaultTax = observer(({ setCloseModal, item, onRefresh }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'manage_tax' });

    const onSubmit = async (item: any) => {
        try {
            let param = {
                is_default: 1
            }
            let resApi = await ProductAPI.updateTax(item!.id, param)
            if (!resApi.Status) {
                Toast(resApi.Message || '', 'error');
            } else {
                Toast(t("success_update_tax") || '', 'success');
                setCloseModal(false)
                onRefresh()
            }
        } catch (e) {
        }
    }

    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[104px] w-full flex flex-col items-center justify-center'>
                <span className="text-llg font-medium text-gray-900">{t('confirm_set_default_tax')}</span>
            </div>
            <div className='flex-none h-[48px] w-full flex flex-row border-t border-gray-100'>
                <div className="w-1/2 flex justify-center items-center border-r border-gray-100">
                    <ButtonBase label={t('button_cancel') || ''} size='xs'
                        onClick={() => {
                            setCloseModal(false)
                        }}
                    />
                </div>
                <div className='w-1/2 flex justify-center items-center'>
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('button_confirm') || ''}
                        onClick={() => onSubmit(item)}
                    />
                </div>
            </div>
        </div>
    );
})