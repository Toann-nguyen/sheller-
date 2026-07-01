import { convertNumberToWords, currencyFormat } from "core-common";
import { ADVANCE_REFUND_MONEY_TYPE } from "core-model";
import { useManagementAdvanceMoneyContext, useWarehosuePrintBillContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";
import { Signature } from "./signature";
interface Iprops {
    onCloseModal?: (value: boolean) => void
}

export const PrintAdvanceBillContent = observer((porps: Iprops) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "advance_refund_money" });
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { itemUpdate } = useManagementAdvanceMoneyContext();
    const { dataPrint } = useWarehosuePrintBillContext();
    const { sessionStore } = useCoreStores()
    const { cacheStore } = useCoreStores()
    let { infoCompany } = cacheStore

    console.log("ITEM UPDATE", itemUpdate)

    return (
        <div className="w-full my-4 px-6 space-y-3 text-[9px] leading-[14px] text-gray-900 px-p8 py-p6">
            <div className="flex items-start justify-between gap-3 gap-p4">
                <div className="w-[243px] flex flex-row items-center space-x-2">
                    <div className="w-[65.8px] h-[28px] rounded-[2px] border-gray-200 flex justify-center items-center">
                        {infoCompany.image_ids ?
                            <ImageView id={infoCompany.image_ids[0]} className="w-full h-full aspect-[16/9] object-contain flex-none" />
                            :
                            <div className="w-full h-full object-contain flex justify-center items-center flex-none">
                                <img src={"/images/logo.png"} />
                            </div>
                        }
                    </div>
                    <div className={`flex-1 flex flex-col space-y-0.5 w-[169px]`}>
                        <span className="text-[9px] leading-[14px] font-medium text-black text-p11">{infoCompany.name}</span>
                        <span className="text-[7px] leading-[9px] text-gray-700 text-p11">{infoCompany.address} {infoCompany.ward} {infoCompany.district} {infoCompany.province}</span>
                    </div>
                </div>
                <div>
                    <span className="font-medium text-p11">Mẫu số 01- TT</span>
                </div>
            </div>
            <div className="flex flex-col items-center">
                <span className="text-lmd uppercase font-bold gap-0.5 text-p28 gap-p1">{t('advance')}</span>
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
                <div className="flex gap-0.5 text-p11">
                    <span className="flex-none">{t('address')}:</span>
                    <span>{itemUpdate?.receiver_info?.address ? `${itemUpdate?.receiver_info?.address}, ${itemUpdate?.receiver_info?.ward}, ${itemUpdate?.receiver_info?.district}, ${itemUpdate?.receiver_info?.province}` : t('no_information')}</span>
                </div>
                <div className="flex gap-0.5 text-p11">
                    <span className="flex-none">{t("reason_for_advance")}:</span>
                    <span>{itemUpdate?.content}</span>
                </div>

                <div className="flex items-center gap-0.5 text-p11">
                    <span>{t("refund_deadline2")}:</span>
                    <span>{moment(itemUpdate?.return_advances_due_date).format("YYYY-MM-DD")}</span>
                </div>
                <div className="flex gap-0.5 text-p11">
                    <div className="flex gap-0.5 text-p11">
                        <span className="flex-none">{t("amount")}:</span>
                        <span className="flex-none">{currencyFormat(Number(itemUpdate?.amount))}</span>
                    </div>
                    <span className="ml-6">({t('write_in_words')}): {convertNumberToWords(Number(itemUpdate?.amount))}</span>
                </div>
                <div className="flex items-center gap-0.5 text-p11">
                    <span>{t('document')}:</span>
                </div>

            </div>
            <Signature signData={itemUpdate?.approvals}/>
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
    )
})
