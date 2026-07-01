import { observer } from "mobx-react"
import { FooterCreateTransferWithdrawalMoney } from "src/modules/accountant/components/transfer-money/create-transfer-withdrawal-money/footer-create-transfer-withdrawal-money"
import { HeaderCreateTransferWithdrawalMoney } from "src/modules/accountant/components/transfer-money/create-transfer-withdrawal-money/header-create-transfer-withdrawal-money"
import { ContentCreateTransferWithdrawalMoney } from "./content-create-transfer-withdrawal-money"


export const CreateTransferWithdrawalMoneyContainer = observer(() => {
    return (
        <div className="flex flex-col ">
            <HeaderCreateTransferWithdrawalMoney />
            <ContentCreateTransferWithdrawalMoney />
            <FooterCreateTransferWithdrawalMoney />
        </div>
    )
})