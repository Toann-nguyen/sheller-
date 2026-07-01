import { getColorFromId } from "core-common";
import { useSaleOrdersContext } from "core-modules";
import { IOrderDetailV3, SALE_APPROVAL_STATE_V3 } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalApproveOrder } from "src/modules/sale/components/orders-detail/modal-approve-order/modal-approve-order";
import { ButtonBase } from "web-components";

interface IProps {
  data?: IOrderDetailV3;
}
export const CardApproveOrder = observer(({ data }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const { onRefresh, onViewLayout, onCancelOrder, onAgreeApprovalOrder, onRefuseOrder } = useSaleOrdersContext()
  const [isOpenModalApprove, setOpenModalApprove] = useState<{
    isOpen: boolean;
    type: "AGREE" | "REFUSE" | "CANCEL";
  }>({
    isOpen: false,
    type: "AGREE"
  })


  const onConfirm = async () => {
    let res;
    if (isOpenModalApprove?.type === "AGREE") {
      res = await onAgreeApprovalOrder(Number(data?.id))
    }
    if (isOpenModalApprove?.type === "REFUSE") {
      res = await onRefuseOrder(Number(data?.id))
    }
    if (isOpenModalApprove?.type === "CANCEL") {
      res = await onCancelOrder(Number(data?.id))
    }
    return res
  }




  const renderContentModalConfirm = () => {
    if (isOpenModalApprove.type === "AGREE") {
      return t('content_approve_order', { order_code: data?.code })
    }
    if (isOpenModalApprove.type === "REFUSE") {
      return t('content_resfuse_order', { order_code: data?.code })
    }
    return t('content_cancel_order', { order_code: data?.code })
  }

  const renderLabelModalConfirm = () => {
    if (isOpenModalApprove.type === "AGREE" || isOpenModalApprove.type === "REFUSE") {
      return t('approve_order')
    }
    return t('label_cancel_order')
  }

  const renderCardApproveOrder = (approveType) => {
    switch (approveType) {
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL:
        return (
          <div className="flex flex-col gap-2 border-dashed border border-blue-300 rounded-sm p-3 bg-blue-25">
            <span className="text-llg text-gray-700 font-medium">{t('approve_order')}?</span>
            <span className="text-lxs text-gray-500">{t('this_order_requires_your_consent_to_continue_being_processed')}</span>
            <div className="w-full flex items-center justify-center gap-2.5">
              <ButtonBase
                iconLeft="close-outline"
                size="xs"
                label={t('refuse') || ''}
                template="ActionOrangeOutline"
                className="bg-blue-25 w-[114px]"
                onClick={() => setOpenModalApprove({ isOpen: true, type: "REFUSE" })}
              />
              <ButtonBase
                iconLeft="done-outline"
                size="xs"
                label={t('approve') || ''}
                template="ActionBlueOutline"
                className="bg-blue-25 w-[114px]"
                onClick={() => setOpenModalApprove({ isOpen: true, type: "AGREE" })}
              />
            </div>
          </div>
        )
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED:
        return (
          <div className="flex flex-col gap-2 border-dashed border border-blue-300 rounded-sm p-3 bg-blue-25">
            <span className="text-llg text-gray-700 font-medium">{t('the_order_has_been_approved')}</span>
            <div className="flex flex-row gap-2">
              <div style={{ backgroundColor: getColorFromId(data?.approved_info?.approved_by_id || 2) }} className="h-10 w-10 rounded-full flex-none flex items-center justify-center text-[24px] leading-[32px] font-medium text-white">
                {data?.approved_info?.approved_by_name?.slice(0, 1)?.toUpperCase() || "A"}
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-llg text-gray-700 font-medium">{data?.approved_info?.approved_by_name || t('no_information')}</span>
                <span className="text-lxs text-gray-500">Quản lý sales</span>
              </div>
            </div>
          </div >
        )
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_REJECTED:
        return (
          <div className="flex flex-col gap-2 border-dashed border border-red-300 rounded-sm p-3 bg-red-50">
            <span className="text-llg text-gray-700 font-medium">{t('the_order_has_been_denied_approval')}</span>
            <div className="flex flex-row gap-2">
              <div style={{ backgroundColor: getColorFromId(data?.approved_info?.approved_by_id || 2) }} className="h-10 w-10 rounded-full flex-none flex items-center justify-center text-[24px] leading-[32px] font-medium text-white">
                {data?.approved_info?.approved_by_name?.slice(0, 1)?.toUpperCase() || "A"}
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-llg text-gray-700 font-medium">{data?.approved_info?.approved_by_name || t('no_information')}</span>
                <span className="text-lxs text-gray-500">Quản lý sales</span>
              </div>
            </div>
          </div >
        )
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_CANCELED:
        return (
          <div className="flex flex-col gap-2 border-dashed border border-red-300 rounded-sm p-3 bg-red-50">
            <span className="text-llg text-gray-700 font-medium">{t('the_order_has_been_cancelled')}</span>
            <div className="flex flex-row gap-2">
              <div style={{ backgroundColor: getColorFromId(data?.approved_info?.approved_by_id || 2) }} className="h-10 w-10 rounded-full flex-none flex items-center justify-center text-[24px] leading-[32px] font-medium text-white">
                {data?.approved_info?.approved_by_name?.slice(0, 1)?.toUpperCase() || "A"}
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-llg text-gray-700 font-medium">{data?.approved_info?.approved_by_name || t('no_information')}</span>
                <span className="text-lxs text-gray-500">Quản lý sales</span>
              </div>
            </div>
          </div >
        )
    }
    return <></>
  }
  return (
    <>
      {renderCardApproveOrder(data?.sale_approval_state)}
      {isOpenModalApprove?.isOpen &&
        <ModalApproveOrder
          setOpen={value => setOpenModalApprove({ ...isOpenModalApprove, isOpen: value })}
          openModal={isOpenModalApprove?.isOpen}
          label={renderLabelModalConfirm()}
          content={renderContentModalConfirm()}
          onClickSave={() => onConfirm()}
          onRefresh={() => {
            onRefresh()
            onViewLayout(Number(data?.id))
          }}
        />
      }
    </>
  )
})
