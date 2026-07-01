import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";
import './modal-terms.css';
interface IProps {
    onCloseModal: (value: boolean) => void
}

export const ModalTermsRevenua = observer(({ onCloseModal }: IProps) => {
    const { t, } = useTranslation("revenua-report");
    const data = [
        {
            terms: "sl_solds",
            mean: "mean1"
        },
        {
            terms: "sl_reorder",
            mean: "mean2"
        },
        {
            terms: "sl_real",
            mean: "mean3"
        },
        {
            terms: "sl_o",
            mean: "mean4"
        },
        {
            terms: "sl_customer",
            mean: "mean5"
        },
        {
            terms: "money",
            mean: "mean6"
        },
        {
            terms: "stats3",
            mean: "mean7"
        },
        {
            terms: "total%",
            mean: "mean8"
        },
        {
            terms: "%order",
            mean: "mean9"
        },
        {
            terms: "%voucher",
            mean: "mean10"
        },
        {
            terms: "vat",
            mean: "mean11"
        },
        {
            terms: "tax_in_product",
            mean: "mean12"
        },
        {
            terms: "fee_reiverie",
            mean: "mean13"
        },
        {
            terms: "revenue",
            mean: "mean14"
        },
        {
            terms: "revenue_fund",
            mean: "mean15"
        },
        {
            terms: "funds",
            mean: "mean16"
        },
        {
            terms: "stats13",
            mean: "mean17"
        },

    ]
    return <div className="w-full h-full p-0">
        <div className="flex justify-between p-3 items-center font-medium border-b">
            <span>{t("explain_terms")}</span>
            <button onClick={() => onCloseModal(false)}>
                <IconBase icon="close-outline" />
            </button>
        </div>
        <div className="w-full flex  p-4 bg-gray-50 font-medium">
            <span className="w-[269px]">{t("terms")}</span>
            <span className="w-full">{t("mean")}</span>
        </div>
        <div className="w-full h-[400px] overflow-y-auto">
            {data.map((item, index) => <div key={index} className="w-full flex  p-3 font-medium border-b">
                <span className="w-[269px]">{t(`${item.terms}`)}</span>
                <span className="w-full">{t(`${item.mean}`)} </span>
            </div>)}
        </div>
        <div className="w-full  flex justify-end p-3">
            <ButtonBase iconLeft="close" label={t("close")!} template="ActionBlue" size="xs" onClick={() => onCloseModal(false)} />
        </div>
    </div>
})