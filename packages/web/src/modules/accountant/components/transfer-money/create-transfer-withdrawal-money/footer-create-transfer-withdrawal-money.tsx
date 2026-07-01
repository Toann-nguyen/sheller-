import { useCreateTransferWithdrawalMoneyContext, useManagementTransferWithdrawMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";


export const FooterCreateTransferWithdrawalMoney = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { onCreateTransferMoney, clearData, onValidate } = useCreateTransferWithdrawalMoneyContext()
    const { setCreateOrUpdate, onRefresh } = useManagementTransferWithdrawMoneyContext()
    const onClose = () => {
        clearData()
        setCreateOrUpdate(false)
    }

    const onSubmit = async () => {
        try {
            if (!onValidate()) return;
            showLoading()
            const rs = await onCreateTransferMoney();
            if (rs.status) {
                Toast(rs.message || "", "success")
                onClose()
                onRefresh()
            } else {
                Toast(rs.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='w-full flex flex-row space-x-2 justify-end px-3 py-2 border-y border-gray-100 items-center '>
            <ButtonBase
                size='xs' label={t("cancel")!}
                template='ActionBgNone'
                onClick={onClose}
            />
            <ButtonBase
                iconLeft={'add-outline'}
                size='xs' label={t("transfer_money")!}
                template='ActionBlue'
                onClick={() => onSubmit()}
            />
        </div>
    );
})