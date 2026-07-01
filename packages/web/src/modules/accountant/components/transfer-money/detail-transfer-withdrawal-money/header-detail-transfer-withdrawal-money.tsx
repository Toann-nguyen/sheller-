import { TRANSFER_WITHDRAWAL_MONEY_STATUS } from "core-model";
import { useCreateTransferWithdrawalMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, IconBase, Toast } from "web-components";

interface IProps {
    id?: any;
}
export const HeaderDetailTransferWithdrawalMoney = observer(({ id }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const [openModal, setOpenModal] = useState(false);
    const { data, handleUpdateStatusTransferMoney } = useCreateTransferWithdrawalMoneyContext()

    const handleUpdateStatus = async (id, status: number) => {
        showLoading();
        if (data.status === TRANSFER_WITHDRAWAL_MONEY_STATUS.NOT_TRANSFER) {
            const resApi = await handleUpdateStatusTransferMoney(id, status);
            if (resApi.status) {
                data.status = status
                Toast(resApi.message, 'success');
            } else {
                Toast(resApi.message, 'error');
            }
        }
        hideLoading();
    }
    return (
        <div className="w-full flex items-center justify-between px-3 py-[14px] border-b border-gray-100">
            <div className="">
                <span className="text-llg font-medium text-gray-900">{t('detail')} #{data?.code}</span>
            </div>
            {data.status === TRANSFER_WITHDRAWAL_MONEY_STATUS.NOT_TRANSFER &&
                <ButtonAdd
                    iconLeft={"verified-outline"}
                    label={t("transferred")!}
                    template='ActionBlueOutline'
                    onClick={() => handleUpdateStatus(id, TRANSFER_WITHDRAWAL_MONEY_STATUS.TRANSFERRED)}
                    menus={[
                        {
                            key: 0,
                            icon: <div className="flex items-center gap-2">
                                <IconBase icon='close-outline' color={Colors.red[300]} size={'16px'} />
                                <span className="text-lmd text-red-300">{t('cancel')}</span>
                            </div>,
                            onClick: () => {
                                handleUpdateStatus(id, TRANSFER_WITHDRAWAL_MONEY_STATUS.CANCEL)
                            }
                        }
                    ]}
                />}
        </div>
    )
}
)