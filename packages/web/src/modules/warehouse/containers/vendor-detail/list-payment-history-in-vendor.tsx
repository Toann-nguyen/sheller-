import { currencyFormat } from "core-common";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const ListPaymentHistoryInVendor = observer(() => {
    const [t] = useTranslation('vendor', { keyPrefix: 'detail' });
    return (
        <>
            <div className='flex flex-row w-full h-10 items-center font-medium border-b text-gray-900'>
                <span className='w-[53px] px-3 flex-none'>{t("stt")}</span>
                <span className='w-[15%] flex-none px-3'>{t("time")}</span>
                <span className='w-[15%] flex-none px-3'>{t("price2")}</span>
                <span className='w-[15%] flex-none px-3'>{t("content")}</span>
                <span className='w-full px-3'>{t("account")}/{t('receiver')}</span>
                <span className='w-[15%] flex-none px-3'>{t("note")}</span>
            </div>
            <div className='flex flex-row w-full h-12 items-center border-b text-gray-700 cursor-pointer hover:shadow-md'>
                <span className='w-[53px] px-3 flex-none'>{1}</span>
                <div className='w-[15%] flex-none px-3 flex items-center gap-2'>
                    04/04/2024
                </div>
                <span className='w-[15%] flex-none px-3'>{currencyFormat(10000000)}</span>
                <div className='w-[15%] flex-none px-3 '>
                    Thanh toán tiền hàng
                </div>
                <span className='w-full px-3 flex gap-2'>
                    <div className="w-[74px] h-8 flex-none object-cover flex justify-center items-center px-1 py-2 border border-gray-100">
                        <img src={'/images/logo.png'} />
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-lmd text-gray-900">1026380666</span>
                        <span className="text-lxs text-gray-500">Ngân hàng TMCP An Bình</span>
                    </div>
                </span>
                <span className='w-[15%] flex-none px-3'>Thanh toán tiền hàng</span>

            </div>
        </>
    )
})