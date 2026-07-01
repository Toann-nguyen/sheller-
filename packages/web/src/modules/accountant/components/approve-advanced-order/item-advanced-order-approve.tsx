import { currencyFormatRound } from "core-common";
import { ADVANCE_REFUND_MONEY_STATUS, ADVANCE_REFUND_MONEY_TYPE, AdvancedOrderTemplateModel, AdvanceRefundMoneyModel, INDIVIDUAL_APPROVAL_STATUS } from "core-model";
import { useApproveAdvancedOrderContext } from "core-modules";
import { AccountingAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase, Toast } from "web-components";
import { ModalPreviewAdvancedOrderBill } from "../../containers/approve-advanced-order/modal-approve-advanced-order/modal-approve-advanced-order";
import { AvatarApprove } from "./dropdown-avatar-approve";

interface IProps {
  item: AdvanceRefundMoneyModel;
}


export const ItemAdvancedOrderApprove = observer(({ item }: IProps) => {
  const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });
  const modalRef = useRef<any>();
  const { onRefresh } = useApproveAdvancedOrderContext()

  console.log("MODAL ITEM", item)
  const dataFilter = [
    {
      id: ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL,
      name: t('approving'),
      color: Colors.yellow[100],
      colorText: Colors.yellow[400],
    },
    {
      id: ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_APPROVED,
      name: t('agree'),
      color: Colors.green[100],
      colorText: Colors.green[400],
    },
    {
      id: ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_REJECTED,
      name: t('refuse'),
      color: Colors.red[100],
      colorText: Colors.red[400],
    },
  ]

  const onApprovePaymentOrder = async (approval_status: INDIVIDUAL_APPROVAL_STATUS) => {
    showLoading()
    let params = {
      approval_status: approval_status
    }
    let res = await AccountingAPI.approveAdvanceRefundMoney(item.id!, params)
    if (res.Status) {
      Toast(res.Message, "success")
      modalRef.current?.close()
      onRefresh()
    } else {
      Toast(res.Message, "error")
    }
    hideLoading()
  }

  let currentStatus = dataFilter.find(x => x.id == item.status);

  let dataBill = useMemo(() => {
    let newbill: AdvancedOrderTemplateModel = {
      header: {
        code: item?.code,
        created_at: moment(item?.created_at),
        amount: item?.amount,
      },
      code: item?.code,
      created_at: moment(item?.created_at),
      amount: item?.amount,
      receiver_name: item?.receiver_info?.name,
      descriptions: item?.content,
      advances_date: moment(item?.advances_date),
      created_by_name: item?.created_by_name,
      bank_account_name: item?.type == ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER ? item?.receiver_bank_account?.owner : "",
      bank_account_number: item?.type == ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER ? item?.receiver_bank_account?.number : "",
      payment_method_name: item?.type == ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER ? t("transfer") : t("cash"),
      bank_receiver_name: item?.type == ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER ? item?.receiver_bank_account?.bank_name : "",
      approver_count: item?.approvals ? item.approvals.length : 4,
      receiver_address: item?.receiver_info?.address,
      request_by_name: item.requested_by_name,
      province: item.receiver_info?.province,
      district: item.receiver_info?.district,
      ward: item.receiver_info?.ward,
      document_list: []
    }

    return newbill
  }, [item])

  return (
    <div className="w-full px-3 py-2 gap-2">
      <div className="w-full flex flex-row items-center justify-between">
        <div className="flex flex-row gap-2 items-center">
          <span className="text-llg text text-gray-700 font-medium">{item?.code}</span>
          <div className="flex flex-row gap-2">
            <div
              className="py-0.5 px-2 rounded-full"
              style={{ backgroundColor: currentStatus?.color, color: currentStatus?.colorText }}
            >
              {currentStatus?.name}
            </div>
          </div>
        </div>
        <ButtonIcon
          onClick={() => modalRef.current?.open()}
          icon='auction-outline' size={'xs'} />
      </div>
      <div className="w-full flex flex-row space-x-3">
        <div className="flex flex-col gap-1 flex-[2] text-lmd">
          <div className="flex flex-row gap-2 items-center">
            <IconBase size={16} icon="profile-outline" />
            <span>{t("proponent")}: {item.requested_by_name}</span>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <IconBase size={16} icon="vali-outline" />
            <span>{t("department")}: {item.department}</span>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <IconBase size={16} icon="profile-outline" />
            <span>{t("create_by")}: {item.created_by_name}</span>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <IconBase size={16} icon="detail-3" />
            <span>{t("advance_date2")}: {moment(item.advances_date).format("DD/MM/YYYY")}</span>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <IconBase size={16} icon="detail-3" />
            <span>{t("refund_deadline2")}: {moment(item.return_advances_due_date).format("DD/MM/YYYY")}</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 flex-[2]">
          <span className="text-lmd text-gray-500">{t("beneficiary")}</span>
          <span className="text-lmd font-medium">{item.receiver_info?.name}</span>
          <span className="text-lmd">{t("phoen_number")}: {item.receiver_info?.phone_number}</span>
          <span className="text-lmd">{t("address")}: {item.receiver_info?.address} {item.receiver_info?.ward} {item.receiver_info?.district} {item.receiver_info?.province}</span>
          {item.type == ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER ? <div className="flex flex-row gap-2">
            <div className="w-[65px] h-[34px] border">
              {
                <img className="w-full h-full object-contain" src={item.receiver_bank_account?.bank_logo ? item.receiver_bank_account?.bank_logo : "/images/icons-new/icon-bank.png"} />
              }
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-medium text-llg">{item.receiver_bank_account?.number}</span>
              <span className="text-lxs text-gray-700">{item.receiver_bank_account?.bank_name}</span>
            </div>
          </div> :
            <div className="flex flex-row gap-2 font-medium">
              <span>{t("cash_advanved")}</span>
            </div>
          }
        </div>
        <div className="flex flex-col gap-4 flex-1">
          <div className="flex flex-col gap-1 flex-[1]">
            <span className="text-lmd text-gray-500">{t("content")}</span>
            <span className="text-lmd font-medium">{item.content}</span>
          </div>
          <div className="flex flex-col gap-1 flex-[1]">
            <span className="text-lmd text-gray-500">{t("amount")}</span>
            <span className="text-lmd font-medium">{currencyFormatRound(item.amount)}</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 flex-[2] text-lmd">
          <span className="text-lmd text-gray-500">{t("approver")}: {item.approvals?.length}</span>
          <div className="flex flex-row gap-2 w-full">
            {item.approvals?.map((el, index) => (
              <AvatarApprove item={el} key={index} />
            ))}
          </div>
        </div>
      </div>
      <ModalPreviewAdvancedOrderBill
        status={item?.status}
        onApprove={onApprovePaymentOrder}
        dataBill={dataBill}
        ref={modalRef} />
    </div >
  )
})
