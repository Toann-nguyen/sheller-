import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { useCreateAdvanceRefundMoneyContext, useManagementAdvanceMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { isNumeric, isObject, onChangeToNumber } from "web-common";
import { InputEditing } from "web-components";


export const TabContentCreateAdvanceMoney = observer(() => {
  const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
  const { data } = useCreateAdvanceRefundMoneyContext()
  const { itemUpdate, step, setOpenModalTransferMoney } = useManagementAdvanceMoneyContext()
  const refInputQty = useRef<any>();

  const handleChangeNumber = (value, key) => {
    if (value && !isNumeric(value)) {
      data![key] = onChangeToNumber(currencyFormatToInt(value));
      setTimeout(() => {
        refInputQty.current?.clearInput();
      }, 200)
    } else {
      data![key] = onChangeToNumber(currencyFormatToInt(value));
    }
  }



  return (
    <div className="flex flex-col gap-1 py-3 w-[50%] text-md">
      <div className="min-h-[22px] flex gap-2">
        <span className="w-[100px] flex-none text-right">{t('amount')} ({CURRENCY_MONEY.VND}):</span>
        <div className="w-full flex flex-col">
          <InputEditing
            disabled={step !== 1}
            value={currencyFormat(Number(data?.amount))}
            placeholder={"0"}
            onChange={(value) => handleChangeNumber(value, "amount")}
          />
          {data?.err_amount && <span className="text-red-300 text-lxs">{t(data?.err_amount)}</span>}
        </div>
      </div>
      <div className="min-h-[22px] flex items-center gap-2">
        <span className="w-[100px] flex-none text-right">{t('content')}:</span>
        <div className="w-full flex items-center">
          <InputEditing
            disabled={step !== 1}
            value={data.content}
            placeholder={t('enter_content')!}
            onChange={(value) => data.content = value}
          />
        </div>
      </div>
      {(step === 3 || step === 4) &&
        <div className="min-h-[22px] flex items-center gap-2">
          <span className="w-[100px] flex-none text-right">{t('expend_sheet')}:</span>
          <div className="text-md flex items-center gap-3">
            <span className="text-blue-400">{data?.expense_sheet?.code}</span>
            {isObject(itemUpdate?.expense_sheet?.money_transfer) ?
              <span className="text-green-500">({t('transfered_money')})</span>
              :
              <button
                onClick={() => {
                  setOpenModalTransferMoney(true)
                }}
                className="text-blue-400">
                ({t('transfer_money')})
              </button>}

          </div>
        </div>
      }
    </div>
  )
})
