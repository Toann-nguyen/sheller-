import { convertNumberToWords, currencyFormat } from "core-common";
import { useManagementAdvanceMoneyContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";
interface Iprops {
    onCloseModal?: (value: boolean) => void
}

export const PrintAdvanceDetailContent = observer((porps: Iprops) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "advance_refund_money" });
    const { itemUpdate } = useManagementAdvanceMoneyContext();
    const { sessionStore } = useCoreStores()
    const { cacheStore } = useCoreStores()
    let { infoCompany } = cacheStore

    const getTotalAmount = () => {
        let total = 0;
        itemUpdate?.details?.forEach(item => {
            total += Number(item.amount)
        })
        return total;
    }
    return (
        <div className="w-full my-4 px-4 space-y-3 text-[9px] leading-[14px] text-gray-900 px-p8 py-p6">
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
                    <span className="font-medium text-p11">{t("denominator")} 01- TT</span>
                </div>
            </div>
            <div className="flex flex-col items-center gap-0.5 gap-p1">
                <span className="text-lmd uppercase font-bold text-p28">{t('detailed_advance')}</span>
                <span className="italic text-gray-700 text-p11">{`${t('day')} ${moment(itemUpdate?.advances_date).format("DD")} ${t('month').toLowerCase()} ${moment(itemUpdate?.advances_date).format("MM")} ${t('year').toLowerCase()} ${moment(itemUpdate?.advances_date).format("YYYY")}`}</span>
            </div>
            <div className="flex flex-col">
                <div className="w-full flex border-t border-gray-100 text-p11">
                    <div className="px-0.5 min-w-[20px] w-[6%] flex-none py-0.5 border-b border-l border-gray-100 text-center py-p1">{t('serial_short')}</div>
                    <div className="px-1.5 min-w-[103px] w-[28%]  py-0.5 border-b border-l border-gray-100 py-p1">{t('content')}</div>
                    <div className="px-1.5 min-w-[41px] w-[6%] flex-none py-0.5 border-b border-l border-gray-100  text-center py-p1">{t('quantity_short')}</div>
                    <div className="px-1.5 min-w-[83px] w-[20%] flex-none py-0.5 border-b border-l border-gray-100  text-center py-p1">{t('unit_price')}</div>
                    <div className="px-1.5 min-w-[82px] w-[20%] flex-none py-0.5 border-b border-l border-gray-100  text-center py-p1">{t('amount')}</div>
                    <div className="px-1.5 min-w-[83px] w-[20%] flex-none py-0.5 border-b border-x border-gray-100  text-center py-p1">{t('note')}</div>
                </div>

                {itemUpdate?.details?.map((item, index) => (
                    <div key={index} className="w-full flex text-p11">
                        <div className="px-0.5 min-w-[20px] w-[6%] flex-none py-0.5 border-b border-l border-gray-100 text-center py-p1">{index + 1}</div>
                        <div className="px-1.5 min-w-[103px] w-[28%] py-0.5 border-b border-l border-gray-100 py-p1">{item?.content}</div>
                        <div className="px-1.5 min-w-[41px] w-[6%] flex-none py-0.5 border-b border-l border-gray-100  text-center py-p1">{item?.qty}</div>
                        <div className="px-1.5 min-w-[83px] w-[20%] flex-none py-0.5 border-b border-l border-gray-100  text-center py-p1">{currencyFormat(Number(item?.price))}</div>
                        <div className="px-1.5 min-w-[82px] w-[20%] flex-none py-0.5 border-b border-l border-gray-100  text-center py-p1">{currencyFormat(Number(item?.amount))}</div>
                        <div className="px-1.5 min-w-[83px] w-[20%] flex-none py-0.5 border-b border-x border-gray-100  text-center py-p1"></div>
                    </div>
                ))}


                <div className="w-full flex text-p11">
                    <div className="px-1.5 min-w-[253px] w-full py-0.5 border-b border-l border-gray-100 py-p1 px-p3">{t('sum')}</div>
                    <div className="px-1.5 min-w-[85px] w-[20%] flex-none py-0.5 border-b border-l border-gray-100  text-center py-p1">{currencyFormat(Number(getTotalAmount()))}</div>
                    <div className="px-1.5 min-w-[85px] w-[20%] flex-none py-0.5 border-b border-x border-gray-100  text-center py-p1"></div>
                </div>
                <div className="w-full flex py-0.5 px-1.5 border-x border-b border-gray-100 text-p11 px-p3">
                    <span className="">{t("sum2")} ({t("by_word")}): {convertNumberToWords(Number(getTotalAmount()))}</span>
                </div>
            </div>
        </div>
    )
})
