import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TransactionHistoryProject } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-payment-project/transaction-history-project";
import { CollapseExtend, IconBase } from "web-components";


export const TabPaymentProjectContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [openDetail, setOpenDetail] = useState<number[]>([])
  const renderIcon = (key) => {
    switch (key) {
      case 1:
        return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-green-100 text-green-500">
          <span className="text-[8px] leading-[8px] font-semibold">C</span>
        </div>
      case 2:
        return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-red-100 text-red-300">
          <span className="text-[8px] leading-[8px] font-semibold">R</span>
        </div>
      default:
        return undefined
    }
  }

  const renderStatus = (status) => {
    switch (status) {
      case 1:
        return <span className="text-llg font-medium text-green-500">{t('exploiting')}</span>
      case 2:
        return <span className="text-llg font-medium text-gray-700">{t('stop_mining')}</span>
      default:
        return undefined
    }
  }

  const handleToggle = (key) => {
    setOpenDetail(prev => {
      const isKey = openDetail.includes(key)
      if (isKey) {
        return openDetail.filter(item => item !== key)
      } else {
        return [...prev, key]
      }
    })
  }

  const isOpenDetail = (key) => {
    if (openDetail?.includes(key)) {
      return true;
    }
    return false
  }

  return (
    <div className="w-full h-full text-lmd text-gray-700">
      {
        [1, 2].map((item, index) => (
          <>
            <div className={classNames("w-full h-[56px] pl-3 pr-1.5 py-2.5 flex items-center justify-between gap-1.5 border-b border-gray-100 text-lmd text-gray-700 hover:shadow-md",
              { "bg-blue-25": isOpenDetail(index) }
            )}>
              <div className="flex flex-none flex-col gap-1.5">
                <div className="flex gap-4 items-center">
                  <span className="font-medium text-gray-900 flex-none line-clamp-1">#KT0001 Lần khai thác thứ 2</span>
                  {renderIcon(item)}
                </div>
                <div className="flex gap-1 text-gray-500">
                  <IconBase icon="detail-3" size={16} color="currentColor" />
                  <span>{t('effect')}:</span>
                  <span>{`01/08/2024 - 31/12/2024`}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {renderStatus(index + 1)}
                <button
                  onClick={() => handleToggle(index)}
                  className="w-7 h-7  flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-green-500 rounded-full"
                >
                  <IconBase icon={isOpenDetail(index) ? "arrowdown" : "arrowright"} size={16} color="currentColor" />
                </button>
              </div>

            </div>
            <CollapseExtend isOpen={isOpenDetail(index)}>
              <>
                <div className="p-3 flex flex-col gap-1">
                  <span className="font-medium">{t('number_of_rooms_sold')}: 20</span>
                  <span>{t('deposit_amount_collected_from_customers')}: {currencyFormat(5000000)} {CURRENCY_MONEY.VND}</span>
                  <span>{t('the_deposit_amount_has_been_paid_to_the_investor_and_homeowner')}: {currencyFormat(5000000)} {CURRENCY_MONEY.VND}</span>
                  <span>{t('the_remaining_amount_owed')}: {currencyFormat(5000000)} {CURRENCY_MONEY.VND}</span>
                </div>
                <TransactionHistoryProject />
              </>

            </CollapseExtend>
          </>

        ))
      }
    </div>
  )
})
