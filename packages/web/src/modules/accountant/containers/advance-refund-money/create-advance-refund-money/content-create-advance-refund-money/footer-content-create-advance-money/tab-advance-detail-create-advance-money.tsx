import classNames from "classnames";
import { changQtyToNumber, currencyFormat, currencyFormatToInt } from "core-common";
import { DetailsAdvanceMoneyModel } from "core-model";
import { useCreateAdvanceRefundMoneyContext, useManagementAdvanceMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, InputEditing } from "web-components";

export const TabAdvanceDetailCreateAdvanceMoney = observer(() => {
  const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
  const { data, addItemDetail, deleteItemDetail } = useCreateAdvanceRefundMoneyContext();
  const { itemUpdate, step } = useManagementAdvanceMoneyContext();
  const qtyCurrencyRef = useRef<any>();
  const priceCurrencyRef = useRef<any>();
  const amountCurrencyRef = useRef<any>();
  

  const addItemDetailItem = () => {
    data.details?.push( new DetailsAdvanceMoneyModel())
  }

  return (
    <>
      <div className="text-lmd text-gray-900">
        <div className="w-full flex flex-row font-medium">
          <div className="w-[54px] flex-none border-l border-b border-gray-100 px-3 py-[14px]">{t('serial')}</div>
          <div className="min-w-[378px] w-full border-l border-b border-gray-100 px-3 py-[14px]">{t('advance_content')}</div>
          <div className="min-w-[108px] w-[10%] flex-none border-l border-b border-gray-100 px-3 py-[14px]">{t('quantity')}</div>
          <div className="min-w-[162px] w-[15%] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-end">{t('unit_price')}</div>
          <div className="min-w-[162px] w-[15%] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-end">{t('amount')}</div>
          <div className="min-w-[162px] w-[20%] flex-none border-l border-b border-gray-100 px-3 py-[14px]">{t('note')}</div>
          <div className="w-[54px] flex-none border-l border-b border-gray-100 px-3 py-[14px]"></div>
        </div>
        {step !== 1 &&
          (itemUpdate?.code &&
            itemUpdate?.details && itemUpdate?.details?.length > 0 ? itemUpdate?.details.map((item, index) => {
              return (
                <div key={index} className="w-full flex flex-row">
                  <div className="w-[53px] flex-none border-l border-b border-gray-100 px-3 py-[14px]">{index + 1}</div>
                  <div className="min-w-[378px] w-full border-l border-b border-gray-100 px-3 py-[14px]">
                    <InputEditing
                      disabled={true}
                      placeholder={t('content')!}
                      value={item?.content}
                    />
                  </div>
                  <div className="min-w-[108px] w-[10%] flex-none border-l border-b border-gray-100 px-3 py-[14px]">
                    <InputEditing
                      disabled={true}
                      className=" w-full text-end"
                      placeholder={"0"}
                      value={item?.qty}
                    />
                  </div>
                  <div className="min-w-[162px] w-[15%] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-end">
                    <InputEditing
                      disabled={true}
                      className=" w-full text-end"
                      placeholder={"0"}
                      value={currencyFormat(Number(item?.price))}
                    />
                  </div>
                  <div className="min-w-[162px] w-[15%] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-end">
                    <InputEditing
                      disabled={true}
                      className=" w-full text-end"
                      placeholder={"0"}
                      value={currencyFormat(Number(item?.amount))}
                    />
                  </div>
                  <div className="min-w-[162px] w-[20%] flex-none border-l border-b border-gray-100 px-3 py-[14px]">
                    <InputEditing
                      disabled={true}
                      placeholder={t('content')!}
                      value={item?.note}
                    />
                  </div>
                  <div className="w-[54px] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-center">

                  </div>
                </div>
              )
            }) : <div className="w-full flex flex-row p-3 border-b border-gray-100">
            {t('dont_have_detail_advance')}
          </div>
          )

        }
        {step === 1 &&
          data?.details && data?.details?.length > 0 && data?.details.map((item, index) => {
            return (
              <div key={index} className="w-full flex flex-row">
                <div className="w-[53px] flex-none border-l border-b border-gray-100 px-3 py-[14px]">{index + 1}</div>
                <div className="min-w-[378px] w-full border-l border-b border-gray-100 px-3 py-[14px]">
                  <InputEditing
                    className={classNames(
                      {"border-red-300 border-b": item.err_content},
                    )}
                    placeholder={t('content')!}
                    value={item?.content}
                    onChange={value => item!.content = value}
                  />
                </div>
                <div className="min-w-[108px] w-[10%] flex-none border-l border-b border-gray-100 px-3 py-[14px]">
                  <InputEditing
                    ref={qtyCurrencyRef}
                    className={classNames( "w-full text-end",
                      {"border-red-300 border-b": item.err_qty},
                    )}
                    value={currencyFormat(Number(item?.qty))}
                    onChange={value => {
                      let unit = changQtyToNumber(currencyFormatToInt(value), qtyCurrencyRef)
                      item.qty = unit
                    }}
                  />
                </div>
                <div className="min-w-[162px] w-[15%] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-end">
                  <InputEditing
                    ref={priceCurrencyRef}
                    className={classNames( "w-full text-end",
                      {"border-red-300 border-b": item.err_price},
                    )}
                    value={currencyFormat(Number(item?.price))}
                    onChange={value => {
                      let unit = changQtyToNumber(currencyFormatToInt(value), priceCurrencyRef)
                      item.price = unit
                    }}
                  />
                </div>
                <div className="min-w-[162px] w-[15%] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-end">
                  <InputEditing
                    ref={amountCurrencyRef}
                    className={classNames( "w-full text-end",
                      {"border-red-300 border-b": item.err_amount},
                    )}
                    value={currencyFormat(Number(item?.amount))}
                    onChange={(value) => {
                      let unit = changQtyToNumber(currencyFormatToInt(value), amountCurrencyRef)
                      item.amount = unit
                    }}
                  />
                </div>
                <div className="min-w-[162px] w-[20%] flex-none border-l border-b border-gray-100 px-3 py-[14px]">
                  <InputEditing
                    placeholder={t('content')!}
                    value={item?.note}
                    onChange={value => item!.note = value}
                  />
                </div>
                <div className="w-[54px] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-center">
                  <button
                    onClick={() => deleteItemDetail(index)}
                    className="text-gray-400 h-5 w-5 rounded-full hover:bg-gray-50 hover:text-red-300">
                    <IconBase icon="delete-outline" size="16" color={"currentColor"} />
                  </button>
                </div>
              </div>
            )
          })
        }
        {/* {step === 1 && < div className="w-full flex flex-row">
          <div className="w-[53px] flex-none border-l border-b border-gray-100 px-3 py-[14px]">{data?.details ? data?.details?.length + 1 : 1}</div>
          <div className="min-w-[378px] w-full border-l border-b border-gray-100 px-3 py-[14px]">
            <InputEditing
              placeholder={t('content')!}
              value={data.item_detail?.content}
              onChange={value => data.item_detail!.content = value}
            />
          </div>
          <div className="min-w-[108px] w-[10%] flex-none border-l border-b border-gray-100 px-3 py-[14px]">
            <InputEditing
              className=" w-full text-end"
              placeholder={"0"}
              value={currencyFormat(Number(data.item_detail?.qty))}
              onChange={value => data.item_detail!.qty = onChangeToNumber(currencyFormatToInt(value))}
            />
          </div>
          <div className="min-w-[162px] w-[15%] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-end">
            <InputEditing
              className=" w-full text-end"
              placeholder={"0"}
              value={currencyFormat(Number(data.item_detail?.price) || 0)}
              onChange={(value) => data.item_detail!.price = onChangeToNumber(currencyFormatToInt(value))}
            />
          </div>
          <div className="min-w-[162px] w-[15%] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-end">
            <InputEditing
              className=" w-full text-end"
              placeholder={"0"}
              value={currencyFormat(Number(data.item_detail?.amount))}
              onChange={(value) => data.item_detail!.amount = onChangeToNumber(currencyFormatToInt(value))}
            />
          </div>
          <div className="min-w-[162px] w-[20%] flex-none border-l border-b border-gray-100 px-3 py-[14px]">
            <InputEditing
              placeholder={t('content')!}
              value={data.item_detail?.note}
              onChange={value => data.item_detail!.note = value}
            />
          </div>
          <div className="w-[54px] flex-none border-l border-b border-gray-100 px-3 py-[14px] text-center">

          </div>
        </div>} */}

      </div >
      {step === 1 && <div className="p-3 flex flex-row items-center space-x-1 cursor-pointer">
        <IconBase icon="add-outline" size="12" color={Colors.blue[400]} />
        <button
          onClick={(e) => {
            e.stopPropagation()
            addItemDetailItem()
          }
          }
          className="text-lmd text-blue-400">
          {t('add_line')}
        </button>
      </div>
      }
    </>
  )
})
