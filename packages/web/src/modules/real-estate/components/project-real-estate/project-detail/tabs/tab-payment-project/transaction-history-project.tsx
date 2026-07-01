import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import moment from "moment";
import { useTranslation } from "react-i18next";

export const TransactionHistoryProject = () => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  return <div className="text-lmd text-gray-700">
    <div className="px-3 h-8 flex items-center font-medium bg-gray-50">
      {t('transaction_history')}
    </div>
    <div className="w-full h-9 font-medium flex items-center border-b border-gray-100">
      <div className="flex min-w-[95px] w-[10%] flex-none px-3">{t('time')}</div>
      <div className="flex min-w-[160px] w-[20%] flex-none px-3">{t('income_expense_bill')}</div>
      <div className="flex min-w-[220px] w-full px-3">{t('content')}</div>
      <div className="flex min-w-[220px] w-full px-3">{t('receiver_account')}</div>
      <div className="flex min-w-[160px] w-[20%] flex-none px-3 ">{t('amount')} {(CURRENCY_MONEY.VND)}</div>
    </div>

    {[1, 2, 3].map((item, index) => (
      <div key={index} className="w-full h-[56px] flex items-center border-b border-gray-100">
        <div className="flex min-w-[95px] w-[10%] flex-none px-3">{moment()?.format("DD/MM/YYYY")}</div>
        <div className="flex min-w-[160px] w-[20%] flex-none px-3">KHKS2221710800001</div>
        <div className="flex min-w-[220px] w-full px-3 line-clamp-1">Thanh toán tiền cọc dự án</div>
        <div className="flex flex-col gap-1 min-w-[220px] w-full px-3 line-clamp-1">
          <span>Nguyễn Văn Tuấn</span>
          <span className="text-gray-500">8389428913892981</span>
        </div>
        <div className="flex min-w-[160px] w-[20%] flex-none px-3 ">
          {currencyFormat(1000000)} {CURRENCY_MONEY.VND}
        </div>
      </div>
    ))}
  </div>
}
