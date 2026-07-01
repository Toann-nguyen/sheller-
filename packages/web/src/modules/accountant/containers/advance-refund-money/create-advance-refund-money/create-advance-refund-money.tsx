import { useManagementAdvanceMoneyContext } from "core-modules"
import { observer } from "mobx-react"
import { HeaderCreateAdvanceRefundMoney } from "src/modules/accountant/components/advance-refund-money/create-advance-refund-money/header-create-advance-refund-money"
import { FooterCreateAdvanceRefundMoney } from "../footer-create-advance-refund-money"
import { ContentCreateAdvanceRefundMoney } from "./content-create-advance-refund-money/content-create-advance-refund-money"
import { ContentCreateAdvanceRefundMoneyStep2 } from "./step2/content-create-advance-refund-money-step2"


interface IProps {
}
export const CreateAdvanceRefundMoney = observer(({ }: IProps) => {
    const { step, setStep } = useManagementAdvanceMoneyContext()
    return (
        <>
            <HeaderCreateAdvanceRefundMoney />
            {step === 1 && <ContentCreateAdvanceRefundMoney step={step} setStep={setStep} />}
            {step !== 1 && <ContentCreateAdvanceRefundMoneyStep2 step={Number(step)} setStep={setStep} />}
            <FooterCreateAdvanceRefundMoney />
        </>
    )
})