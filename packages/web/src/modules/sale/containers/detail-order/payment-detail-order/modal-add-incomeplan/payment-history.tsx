import { useTranslation } from "react-i18next";

export const PaymentHistory = () => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    return (
        <div className='w-full h-full flex flex-col '>
            <div className='flex flex-row h-[44px] bg-gray-50 border-b border-gray-100 px-4 items-center'>
                <div className=' flex-1'>{t("pay_at")}</div>
                <div className=' flex-1'>{t("reconciliation")}</div>
                <div className=' flex-1'>{t("payer")}</div>
                <div className=' flex-1'>{t("bill_code")}</div>
                <div className=' flex-1'>{t("money_amount")}</div>
            </div>
            <div className='w-full h-full flex flex-col'>
                {[1, 2, 3].map((item, index) =>
                    <div key={index} className='flex flex-row h-[44px] border-b border-gray-100 px-4 items-center'>
                        <div className='flex-1'>10/05/2024</div>
                        <div className='flex-1'>11/05/2024</div>
                        <div className='flex-1'>Nguyễn Văn Thành</div>
                        <div className='flex-1'>#PTT202413050005</div>
                        <div className='flex-1'>5.000.000</div>
                    </div>
                )}
            </div>
        </div>
    )
}
