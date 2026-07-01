import { useEditDetailOrderContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';
import './style.css';

interface IProps {
    onCloseModal: (v: boolean) => void
}

export const NotificationChangeModal = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const { data, onSubmit, loading } = useEditDetailOrderContext();
    const onSave = () => {
        onCloseModal(false);
        onSubmit();
    }
    return <div className='flex flex-col '>
        <span className=' py-3 px-4 text-lxl font-medium'>{t("nofication")}</span>
        <span className=' px-4 pt-4'>{t("warning_change")} </span>
        <div className=' mt-[30px] border-t gap-x-3 py-2.5 px-3 flex flex-row justify-end'>
            <ButtonBase onClick={() => onCloseModal(false)} label={t("cancle")!} size='xs' />
            <ButtonBase onClick={onSave} label={t("confirm")!} size='xs' template='ActionBlue' iconLeft='save' />
        </div>
    </div>

})
