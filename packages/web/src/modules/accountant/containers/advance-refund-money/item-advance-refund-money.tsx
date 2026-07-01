import classNames from "classnames";
import { currencyFormat } from "core-common";
import { ADVANCE_REFUND_MONEY_RETURN_STATUS, ADVANCE_REFUND_MONEY_STATUS, AdvanceRefundMoneyModel, InformationInComeSheetAdvanceModel } from "core-model";
import { useCreateAdvanceRefundMoneyContext, useManagementAdvanceMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase } from "web-components";
import { ModalAdvanceExpenseBillDetail } from "./modal-advance-expense-bill-detail/modal-advance-expense-bill-detail";
import { ModalAdvanceIncomeBillDetail } from "./modal-advance-income-bill-detail/modal-advance-income-bill-detail";
import { ModalInComeSheetAdvance } from "./modal-income-sheet-advance/modal-income-sheet-advance";

interface IProps {
  type: ADVANCE_REFUND_MONEY_STATUS
  item: AdvanceRefundMoneyModel;
  context: any;
}
export const ItemAdvanceRefundMoney = observer(({ type, item, context }: IProps) => {
  const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });
  const { setCreateOrUpdate, itemUpdate, setItemUpdate, setStep } = useManagementAdvanceMoneyContext();
  const [dataBill, setDataBill] = useState<any>(null);
  const [openModalAdvanceDetail, setOpenModalAdvanceDetail] = useState(false);
  const [openModalIncomeSheetAdvance, setOpenModalIncomeSheetAdvance] = useState(false);
  const [openModalIncomSheetDetail, setOpenModalIncomSheetDetail] = useState(false);
  const { getDetailBill } = useCreateAdvanceRefundMoneyContext();
  const onClickBtnUpdate = (e) => {
    e.stopPropagation()
    setCreateOrUpdate(true)
    setItemUpdate(item)
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_NEW) {
      setStep(1)
    }
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL) {
      setStep(2)
    }
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_APPROVED) {
      setStep(2)
    }
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_REJECTED) {
      setStep(2)
    }
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_EXPENSE) {
      setStep(3)
    }
  }

  const onClickShowDetailBill = async (id) => {
    showLoading()
    console.log('id', id)
    try {
      const data = await getDetailBill(id)
      setDataBill(data)
      setItemUpdate(item)
      setOpenModalIncomSheetDetail(true)
    } catch (error) {
      console.log('error', error)
    }
    hideLoading()

  }

  const renderStatusReturnAdvance = (type: ADVANCE_REFUND_MONEY_STATUS) => {
    if (item.return_advances_status === ADVANCE_REFUND_MONEY_RETURN_STATUS.NEW) {
      return <div style={{ width: 'fit-content' }} className="px-2 h-6 rounded-full bg-yellow-100 flex flex-row items-center">
        <span className='text-lmd text-yellow-400'>{t('not_yet_done')}</span>
      </div>
    }
    if (item.return_advances_status === ADVANCE_REFUND_MONEY_RETURN_STATUS.OVERDUE) {
      return <div style={{ width: 'fit-content' }} className="px-2 h-6 rounded-full bg-red-100 flex flex-row items-center">
        <span className='text-lmd text-red-300'>{t('overdue')}</span>
      </div>
    }
    if (item.return_advances_status === ADVANCE_REFUND_MONEY_RETURN_STATUS.DONE && type === ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT) {
      return <div style={{ width: 'fit-content' }} className="px-2 h-6 rounded-full bg-green-50 flex flex-row items-center">
        <span className='text-lmd text-green-600'>{t('completed')}</span>
      </div>
    }

    return null;
  }

  const renderStatus = () => {
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_NEW) {
      return <div style={{ width: "fit-content" }} className="px-2 h-6 rounded-full bg-purple-100 flex flex-row items-center">
        <span className='text-lmd text-purple-500'>{t('new_advance')}</span>
      </div>
    }
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL) {
      return <div style={{ width: "fit-content" }} className="px-2 h-6 rounded-full bg-orange-50 flex flex-row items-center">
        <span className='text-lmd text-orange-400'>{t('approving')}</span>
      </div>
    }
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_APPROVED) {
      return <div style={{ width: "fit-content" }} className="px-2 h-6 rounded-full bg-blue-50 flex flex-row items-center">
        <span className='text-lmd text-blue-600 '>{t('agree')}</span>
      </div>
    }

    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_REJECTED) {
      return <div style={{ width: "fit-content" }} className="px-2 h-6 rounded-full bg-orange-50  flex flex-row items-center">
        <span className='text-lmd text-orange-400'>{t('refuse')}</span>
      </div>
    }
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_EXPENSE) {
      return <div style={{ width: "fit-content" }} className="px-2 h-6 rounded-full bg-orange-50 flex flex-row items-center">
        <span className='text-lmd text-orange-300'>{t('expense')}</span>
      </div>
    }
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_FINISHED) {
      return <div style={{ width: "fit-content" }} className="px-2 h-6 rounded-full bg-green-50 flex flex-row items-center">
        <span className='text-lmd text-green-500'>{t('completed')}</span>
      </div>
    }

    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_CANCELED) {
      return <div style={{ width: "fit-content" }} className="px-2 h-6 rounded-full bg-orange-50  flex flex-row items-center">
        <span className='text-lmd text-orange-300'>{t('cancelled')}</span>
      </div>
    }

    return null;
  }

  const renderOverdue = () => {
    if (item.status === ADVANCE_REFUND_MONEY_STATUS.STATUS_FINISHED && item.return_advances_status === ADVANCE_REFUND_MONEY_RETURN_STATUS.DONE) {
      let numDays = moment(item.return_advances_due_date).diff(moment(item.return_advances_date), 'days')
      if (numDays < 0) {
        return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
      }
      if (numDays >= 0) {
        numDays = 0;
        return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
      }
    } else {
      let numDays = moment(item.return_advances_due_date).diff(moment(), 'days')
      if (numDays < 0) {
        return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
      }
      if (numDays >= 0) {
        numDays = 0;
        return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
      }
    }
    return null;
  }

  const renderBtnAction = (type) => {
    if (type === ADVANCE_REFUND_MONEY_STATUS.STATUS_NEW ||
      type === ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL ||
      type === ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_APPROVED ||
      type === ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_REJECTED ||
      type === ADVANCE_REFUND_MONEY_STATUS.STATUS_EXPENSE ||
      type === ADVANCE_REFUND_MONEY_STATUS.STATUS_EXPENSE) {
      return (<div
        onClick={(e) => {
          e.stopPropagation()
          onClickBtnUpdate(e)
        }}
        className="flex flex-row justify-end  items-center space-x-1 cursor-pointer">
        <button

          className="text-lmd text-blue-400">
          {t('update')}
        </button>
        <ButtonIcon
          icon="arrowdown"
          size="xs"
          color={Colors.blue[400]}
        />
      </div>
      )
    }
    if (type === ADVANCE_REFUND_MONEY_STATUS.STATUS_FINISHED ||
      type === ADVANCE_REFUND_MONEY_STATUS.STATUS_CANCELED
    ) {
      return (
        <div
          onClick={async (e) => {
            e.stopPropagation()
            await setItemUpdate(item)
            await setOpenModalAdvanceDetail(true)
          }}
          className="flex flex-row justify-end items-center space-x-1 cursor-pointer">
          <button
            className="text-lmd text-blue-400">
            {t('show_detail')}
          </button>
          <ButtonIcon
            icon="arrowdown"
            size="xs"
            color={Colors.blue[400]}
          />
        </div>
      )
    }

    if (type === ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE ||
      type === ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT
    ) {
      return <div
        onClick={(e) => {
          e.stopPropagation()
        }}
        className="flex flex-row justify-end items-center space-x-1 cursor-pointer">
        <button
          className="text-lmd text-blue-400">
          {t('colect_money')}
        </button>
        <ButtonIcon
          icon="arrowdown"
          size="xs"
          color={Colors.blue[400]}
        />
      </div>
    }
    return null
  }

  return (
    <>
      {(
        type === ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE ||
        type === ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT
      ) &&
        <div className="w-full flex items-center justify-between gap-4 p-3 text-lmd text-gray-700">
          <span className=" min-w-[161px] w-[13%]">{renderStatusReturnAdvance(type)}</span>
          <span className=" min-w-[108px] w-[13%]">{renderOverdue()}</span>
          <span className=" min-w-[108px] w-[13%]">{moment(item?.return_advances_due_date).format('DD/MM/YYYY')}</span>
          <span className=" min-w-[108px] w-[13%]">{item?.return_advances_date ? moment(item?.return_advances_date).format('DD/MM/YYYY') : ''}</span>
          <span className=" min-w-[108px] w-[13%] text-blue-600">{item?.code || ""}</span>
          <div className="min-w-[269px] w-full flex flex-col gap-0.5">
            <span className="text-lmd line-clamp-1">{item?.receiver_info?.name}</span>
            <span className="text-lxs text-gray-500">{item?.receiver_info?.phone_number}</span>
          </div>
          <span className=" min-w-[162px] w-[13%]">{currencyFormat(Number(item?.amount))}</span>
          <div className=" w-[200px] text-end flex-none">
            {item?.return_advances_status === ADVANCE_REFUND_MONEY_RETURN_STATUS.DONE ?
              <div className="flex flex-row justify-end items-center space-x-1 cursor-pointer">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onClickShowDetailBill(item?.income_sheet_id)
                  }}
                  className="text-lmd text-blue-400">
                  {t('show_detail')}
                </button>
                <div className="w-8"></div>
              </div>
              :
              <div className="flex flex-row justify-end items-center space-x-1 cursor-pointer">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setItemUpdate({ ...item, income_sheet_advance: new InformationInComeSheetAdvanceModel() })
                    setOpenModalIncomeSheetAdvance(true)
                  }}
                  className="text-lmd text-blue-400">
                  {t('collect_money')}
                </button>
                <ButtonIcon
                  icon="arrowdown"
                  size="xs"
                  color={Colors.blue[400]}
                />
              </div>}
          </div >
        </div >
      }

      {
        (
          !(type === ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE) &&
          !(type === ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT)
        ) &&
        <div className="w-full flex items-center text-lmd text-gray-700 gap-4 px-3 py-1">
          {type === ADVANCE_REFUND_MONEY_STATUS.STATUS_ALL && <span className=" min-w-[110px] w-[10%]">{renderStatus()}</span>}
          <span className=" min-w-[110px] w-[13%]">{moment(item?.advances_date).format('DD/MM/YYYY')}</span>
          <span className=" min-w-[110px] w-[13%]">{moment(item?.return_advances_due_date).format('DD/MM/YYYY')}</span>
          <span className=" min-w-[110px] w-[13%] text-blue-600">{item?.code || ""}</span>
          <span className=" min-w-[216px] w-[15%] line-clamp-1">{item?.receiver_info?.name}</span>
          <div className="min-w-[323px] w-full flex items-center gap-2">
            {item?.receiver_bank_account?.id ?
              <>
                <img src={item?.receiver_bank_account?.bank_logo} alt="" className="border border-gray-100 w-[70px] h-9 object-contain px-1 py-0.5" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-llg text-gray-900">{item?.receiver_bank_account?.number}</span>
                  <span className="text-lxs text-gray-700 line-clamp-1"> {item?.receiver_bank_account?.bank_name}</span>
                </div>
              </> :
              <div className="flex items-center gap-2">
                <div className="text-lmd h-9 w-[70px] flex-none text-gray-500 border border-gray-100 flex items-center justify-center">
                  <IconBase icon="pricing-outline" color={Colors.gray[200]} size={20} />
                </div>
                <span className="text-lmd text-gray-900 w-full">
                  {t('cash_advance')}
                </span>
              </div>}
          </div>
          <span className="min-w-[162px] w-[13%]">{currencyFormat(Number(item?.amount))}</span>
          <span className="w-[200px] flex-none text-end">
            {renderBtnAction(item?.status)}
          </span>
        </div>

      }
      {openModalAdvanceDetail && <ModalAdvanceExpenseBillDetail openModal={openModalAdvanceDetail} setOpen={setOpenModalAdvanceDetail} />}
      {openModalIncomeSheetAdvance &&
        <ModalInComeSheetAdvance
          data={itemUpdate}
          openModal={openModalIncomeSheetAdvance}
          setOpen={setOpenModalIncomeSheetAdvance}
        />
      }
      {openModalIncomSheetDetail &&
        <ModalAdvanceIncomeBillDetail
          openModal={openModalIncomSheetDetail}
          setOpen={setOpenModalIncomSheetDetail}
          data={dataBill}
        />
      }
    </>

  )
});
