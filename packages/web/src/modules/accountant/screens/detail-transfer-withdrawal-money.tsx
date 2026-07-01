import { CreateTransferWithdrawalMoneyProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { HeaderDetailTransferWithdrawalMoney } from "src/modules/accountant/components/transfer-money/detail-transfer-withdrawal-money/header-detail-transfer-withdrawal-money";
import { ContentDetailTransferWithdrawalMoney } from "../containers/transfer-money/detail-transfer-withdrawal-money/content-detail-transfer-withdrawal-money";



export const DetailTransferWithdrawalMoney = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { id } = useParams();
    return (
        <CreateTransferWithdrawalMoneyProvider>
            <div className="w-full h-full">
                <HeaderDetailTransferWithdrawalMoney id={id} />
                <ContentDetailTransferWithdrawalMoney id={id} />
            </div>
        </CreateTransferWithdrawalMoneyProvider>
    )
});