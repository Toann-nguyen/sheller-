import { useDetailOrderContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, Toast } from 'web-components';
import './style.css';

interface IProps {
    onCloseModal: (v: boolean) => void
    isReject?: boolean
}

export const NotificationFeeOrderModal = observer(({ onCloseModal, isReject }: IProps) => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const { data, loading, onAcceptApprove, onRejectApprove } = useDetailOrderContext();

    const onSave = async () => {
        let res;
        showLoading()
        if (isReject) {
            res = await onRejectApprove();
        } else {
            res = await onAcceptApprove();
        }
        if (res.Status) {
            onCloseModal(false);
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
        hideLoading()
    }


    return <div className='flex flex-col '>
        <span className=' py-3 px-4 text-lxl font-medium'>{t("nofication")}</span>
        <span className=' px-4 pt-4'>{isReject ? t("warning3") : t("warning1")} </span>
        <span className=' px-4 pb-[30px]'>{t("warning2")} </span>
        <div className=' border-t gap-x-3 py-2.5 px-3 flex flex-row justify-end'>
            <ButtonBase onClick={() => onCloseModal(false)} label={t("cancle")!} size='xs' />
            <ButtonBase onClick={onSave} label={t("confirm")!} size='xs' template='ActionBlue' iconLeft='save' />
        </div>
    </div>
})
