import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { convertNumberToCurrency, currencyFormat } from "core-common";
import { ADVANCE_REFUND_MONEY_TYPE } from "core-model";
import { useAdvanceMoneyPrintBillContext, useManagementAdvanceMoneyContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { PrintFooter2 } from "src/based/containers/modal-print-bill-common/print-footer2";
import { ImageView } from "web-components";
import { SignatureExpenseBillDetail } from "../modal-advance-expense-bill-detail/signature_expense_bill_detail";

interface Iprops {
    onCloseModal?: (value: boolean) => void
    refObject?: React.RefObject<any>
}

export const AdvanceTransferMoneyContent = observer((porps: Iprops) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "advance_refund_money" });
    const { itemUpdate } = useManagementAdvanceMoneyContext();
    const { dataPrint } = useAdvanceMoneyPrintBillContext();
    const { sessionStore } = useCoreStores()
    const { cacheStore } = useCoreStores()
    let { infoCompany } = cacheStore

    return (
        <div className="text-p11" ref={porps?.refObject}>
            <div className={classNames('w-full h-[60px] flex-none flex flex-row items-center justify-between h-p78 pl-4',
                { "bg-green-500": dataPrint.is_profresinal },
            )}>
                <div className="flex flex-row items-center justify-between pr-5 ">
                    <div className="flex flex-col items-start gap-0.5 gap-p1 px-p4 py-p4">
                        <Barcode value={itemUpdate?.expense_sheet?.code || ''} lineColor={dataPrint.is_profresinal ? "#FFF" : "#000"} background={"transparent"} width={1} height={24} displayValue={false} margin={0} />
                        <span className={classNames("text-[8px] leading-[12px] text-white text-p11")}>{t("code")}: {itemUpdate?.expense_sheet?.code}</span>
                    </div>
                </div>
                <div className={classNames('min-w-[148px] gap-1 gap-p0 h-full flex flex-col items-center justify-center  bg-green-600 text-white h-p78')}>
                    <span className="text-[10px] leading-[12px] text-p11">{t('total')} ({CURRENCY_MONEY.VND})</span>
                    <span className="font-medium text-llg text-p20">{currencyFormat(Number(itemUpdate?.amount))}</span>
                </div>
            </div>
            <div className="w-full h-pfull py-4 px-6 px-p8 py-p6 space-y-3 text-[9px] bg-white leading-[14px] text-gray-900">
                <div className="flex items-start justify-between gap-3 gap-p5">
                    <div className="flex flex-row items-center space-x-2">
                        <div className="w-[65.8px] h-[28px] w-p78 h-p40 rounded-[2px] border-gray-200 flex justify-center items-center">
                            {infoCompany.image_ids ?
                                <ImageView id={infoCompany.image_ids[0]} className="w-full h-full aspect-[16/9] object-contain flex-none" />
                                :
                                <div className="w-full h-full object-contain flex justify-center items-center flex-none">
                                    <img src={"/images/logo.png"} />
                                </div>
                            }
                        </div>
                        <div className={`flex flex-col space-y-0.5 min-w-[169px] flex-none  gap-p1`}>
                            <span className="text-[9px] leading-[14px] font-medium text-black text-p11">{infoCompany.name}</span>
                            <span className="text-[7px] leading-[9px] text-gray-700 text-p11">{infoCompany.address} {infoCompany.ward} {infoCompany.district} {infoCompany.province}</span>
                        </div>
                    </div>
                    <div>
                        <span className="font-medium text-p11">{t('denominator')} 01- TT</span>
                    </div>
                </div>
                <div className="flex flex-col items-center ">
                    <span className="text-lmd uppercase font-bold text-p18">{t('expend_sheet')}</span>
                    <span className="italic text-gray-700 text-p11">{`${t('day')} ${moment(itemUpdate?.advances_date).format("DD")} ${t('month').toLowerCase()} ${moment(itemUpdate?.advances_date).format("MM")} ${t('year').toLowerCase()} ${moment(itemUpdate?.advances_date).format("YYYY")}`}</span>
                </div>
                <div className="flex flex-col gap-0.5 gap-p1">
                    <div className="flex items-center gap-0.5 text-p11">
                        <span>{t("proponent")}:</span>
                        <span>{itemUpdate?.requested_by_name}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-p11">
                        <span>{t('full_name_of_beneficiary')}:</span>
                        <span>{itemUpdate?.receiver_info?.name}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-p11">
                        <span>{t('address')}:</span>
                        <span>{`${itemUpdate?.receiver_info?.address}, ${itemUpdate?.receiver_info?.ward}, ${itemUpdate?.receiver_info?.district}, ${itemUpdate?.receiver_info?.province}`}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-p11">
                        <span>{t("reason_for_advance")}:</span>
                        <span>{itemUpdate?.content}</span>
                    </div>

                    <div className="flex items-center gap-0.5 text-p11">
                        <span>{t("refund_deadline2")}:</span>
                        <span>{moment(itemUpdate?.return_advances_due_date).format("DD-MM-YYYY")}</span>
                    </div>
                    <div className="flex items-start gap-0.5 text-p11">
                        <div className="flex items-center gap-0.5">
                            <span className="flex-none">{t("amount")}:</span>
                            <span>{currencyFormat(Number(itemUpdate?.amount))}</span>
                        </div>
                        <span className="ml-6">({t('write_in_words')}): {convertNumberToCurrency(Number(itemUpdate?.amount))}</span>
                    </div>
                    {/* <div className="flex items-center gap-0.5 text-p11">
                        <span>{t('document')}:</span>
                    </div> */}

                </div>
                <SignatureExpenseBillDetail/>
                <div className="flex flex-col gap-0.5 gap-p1">
                    <div className="flex items-center gap-0.5 text-p11">
                        <span>{t('create_by')}:</span>
                        <span>{itemUpdate?.created_by_name}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-p11">
                        <span>{t('form_of_advance_payment')}:</span>
                        <span>{itemUpdate?.type === ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER ? t('transfer') : t('cash')}</span>
                    </div>
                    {itemUpdate?.type === ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER &&
                        <>
                            <div className="flex items-center gap-0.5 text-p11">
                                <span>{t('beneficiary_account')}:</span>
                                <span>{itemUpdate?.receiver_bank_account?.owner} - {itemUpdate?.receiver_bank_account?.number} </span>
                            </div>
                            <div className="flex items-center gap-0.5 text-p11">
                                <span>{t("beneficiary_bank")}:</span>
                                <span>{itemUpdate?.receiver_bank_account?.bank_name} </span>
                            </div>
                        </>}
                </div>
            </div>
            <div className="hidden-print">
                <PrintFooter2 />
            </div>
            <div className="fixed bottom-0 left-0 right-0 w-full hidden display-print">
                <PrintFooter2 />
            </div>
        </div>
    )
})
