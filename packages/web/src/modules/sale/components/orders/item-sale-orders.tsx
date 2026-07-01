import { Modal } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { GroupCodeKey, PermissionShortKey, checkPermission, currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { useDetailOrderContext, useManagementSaleOrderContext, useSaleOrdersContext } from "core-modules";
import { IOrderV3, ORDER_PAYMENT_STATUS_GROUPS, SALE_APPROVAL_STATE_V3, STATE_PROCESSING_ORDER_ASSIGN, VIEW_ORDER_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalConfirmationDelete } from "src/based/components/custom/modal-confirmation-delete";
import { ModalProductsOrder } from "src/modules/order/containers/processing/modal-products-order/modal-products-order";
import { DropdownUserCreated } from "src/modules/sale/components/orders/shared-order-component/dropdown-user-created";
import { Colors } from "web-assets";
import { isObject } from "web-common";
import { ButtonAdd, IconBase } from "web-components";

interface IProps {
  item: IOrderV3;
}

// Component này dùng chung cho cả màn hình Phê duyệt đơn hàng
export const ItemSaleOrders = observer(({ item }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "item_order" })
  const { data, onViewLayout, itemView, isViewDetail, viewType, onCancelOrder, onAgreeApprovalOrder, onRefuseOrder } = useSaleOrdersContext()
  const { onRefresh } = useManagementSaleOrderContext()
  const { cancelOrder } = useDetailOrderContext()
  const [openModal, setOpenModal] = useState<{
    type?: 'AGREE' | 'REFUSE' | 'CANCEL',
    isOpen: boolean
  }>({
    type: undefined,
    isOpen: false
  })
  const [isOpenModalProduct, setOpenModalProduct] = useState(false)



  const onConfirm = async () => {
    let res;
    if (openModal.type === "AGREE") {
      res = await onAgreeApprovalOrder(Number(item?.id))
    }
    if (openModal.type === "REFUSE") {
      res = await onRefuseOrder(Number(item?.id))
    }
    if (openModal.type === "CANCEL") {
      res = await onCancelOrder(Number(item?.id))
    }
    return res
  }

  const renderContentConfirmAction = () => {
    if (openModal.type === "AGREE") {
      return t('are_you_sure_you_want_to_approve_the_order', { orderCode: item?.code })
    }
    if (openModal.type === "REFUSE") {
      return t('are_you_sure_you_want_to_refuse_the_order', { orderCode: item?.code })
    }
    if (openModal.type === "CANCEL") {
      return t('are_you_sure_you_want_to_cancel_order', { orderCode: item?.code })
    }
    return ''
  }



  // cả màn hình order sales và màn hình phê duyệt có cùng 1 bộ trạng thái
  const renderOrderStatus = () => {
    switch (item?.sale_approval_state) {
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL:
        return { label: t("waiting_response_status"), color: "text-orange-400" }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED:
        return { label: t("accept_status"), color: "text-green-500" }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_REJECTED:
        return { label: t("rejected"), color: "text-red-300" }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_CANCELED:
        return { label: t("cancel"), color: "text-gray-500" }
      default:
        return { label: t("not_determined"), color: "text-red-300" }
    }
  }

  const menuAction = [
    {
      key: 1,
      actionName: "agree",
      icon: <IconBase icon="done-outline" size={16} />,
      label: t("agree"),
      onClick: () => {
        setOpenModal({
          type: 'AGREE',
          isOpen: true
        })
      },
    },
    {
      key: 2,
      actionName: "see_order",
      icon: <IconBase icon="eye-outline" size={16} />,
      label: t("see_order"),
      onClick: () => {
        setOpenModalProduct(true)
      },
    },
    {
      key: 3,
      actionName: "refuse",
      icon: <IconBase icon="close-outline" size={16} />,
      label: t("refuse"),
      onClick: () => {
        setOpenModal({
          type: 'REFUSE',
          isOpen: true
        })
      },
    },
    {
      key: 4,
      actionName: "cancel_order",
      icon: <IconBase icon="delete-outline" size={16} />,
      label: t("cancel_order"),
      onClick: (e) => {
        setOpenModal({
          type: 'CANCEL',
          isOpen: true
        })
      },
    },
  ]

  let groupKeyApproval = {
    [SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL]: ["see_order", "refuse", "cancel_order"],
    [SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED]: ["cancel_order"],
    [SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_REJECTED]: ["cancel_order"],
    [SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_CANCELED]: []
  }

  let groupKeySaleOrder = {
    [SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL]: ["cancel_order"],
    [SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED]: ["cancel_order"],
    [SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_REJECTED]: ["cancel_order"],
    [SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_CANCELED]: []
  }

  const renderMenuAction = (saleApprovalState) => {
    if (viewType === VIEW_ORDER_TYPE.APPROVE_ORDER) {
      const actionNames = groupKeyApproval[saleApprovalState] || [];
      return menuAction.filter(action => actionNames.includes(action.actionName));

    }
    if (viewType === VIEW_ORDER_TYPE.SALE_ORDER) {
      const actionNames = groupKeySaleOrder[saleApprovalState] || [];
      return menuAction.filter(action => actionNames.includes(action.actionName));
    }
    return []
  };

  const renderLabelButtonAction = (saleApprovalState) => {
    if (viewType === VIEW_ORDER_TYPE.APPROVE_ORDER) {
      if (saleApprovalState === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL) {
        return t('agree')
      } else {
        return t('see_order')
      }
    }
    return t('see_order')
  }

  const renderIconButtonAction = (saleApprovalState) => {
    if (viewType === VIEW_ORDER_TYPE.APPROVE_ORDER) {
      if (saleApprovalState === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL) {
        return 'done-outline'
      } else {
        return 'eye-outline'
      }
    }
    return 'eye-outline'
  }

  const renderActionButton = (saleApprovalState) => {
    if (viewType === VIEW_ORDER_TYPE.APPROVE_ORDER) {
      if (saleApprovalState === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL) {
        return setOpenModal({ type: "AGREE", isOpen: true })
      } else {
        return setOpenModalProduct(true)
      }
    }
    return setOpenModalProduct(true)
  }


  const renderButtonAction = () => {
    return <ButtonAdd
      label={renderLabelButtonAction(item?.sale_approval_state)}
      iconLeft={renderIconButtonAction(item?.sale_approval_state)}
      template="ActionBlueOutline"
      onClick={() => { renderActionButton(item?.sale_approval_state) }}
      menus={renderMenuAction(item?.sale_approval_state)}
    />
  }

  const renderBuyerInfo = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <div
          className="flex items-center text-llg text-gray-900"
          onClick={() => {
            onViewLayout(Number(item?.id))
          }}
        >
          <span className="font-medium">#{item?.code}</span>
          <span className="font-medium px-1">-</span>
          <span className="font-medium line-clamp-1">{item?.buyer_for_info?.name}</span>
          <span className="inline-block w-[1px] h-5 bg-gray-200 mx-2">{""}</span>
          <span className="line-clamp-1">{item?.buyer_for_info?.phone_number ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
          {!isViewDetail && <span className={`${renderOrderStatus()?.color} font-medium mx-3`}>({renderOrderStatus()?.label})</span>}
        </div>
      )
    }
    return (
      <div
        className="flex items-center text-llg text-gray-900"
        onClick={() => {
          onViewLayout(Number(item?.id))
        }}
      >
        <span className="font-medium">#{item?.code}</span>
        <span className="font-medium px-1">-</span>
        {item?.buyer_info?.name && <span className="text-gray-500 px-1 flex-none">{t("buyer") + " "}:</span>}
        <span className="font-medium line-clamp-1 flex-none">{item?.buyer_info?.name}</span>
        <span className="inline-block w-[1px] h-5 bg-gray-200 mx-2">{""}</span>
        <span className="line-clamp-1">{item?.buyer_info?.phone_number}</span>
        {!isViewDetail && <span className={`${renderOrderStatus()?.color} font-medium mx-3`}>({renderOrderStatus()?.label})</span>}
      </div>
    )
  }

  const renderBuyerGiveInfo = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <div className="flex gap-1">
          <IconBase icon="profile-outline" size={16} color={Colors.gray[700]} />
          <span className="text-gray-500 text-left">{t("buy_for")}: {item?.buyer_for_info?.name}</span>
          <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
          <span className="flex-none">{item?.buyer_for_info?.phone_number ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
        </div>
      )
    }
    if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <div className="flex gap-1">
          <IconBase icon="profile-outline" size={16} color={Colors.gray[700]} />
          <span className="font-medium text-left">{t("buy_for")}: {item?.buyer_for_info?.name}</span>
          <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
          <span className="flex-none">{item?.buyer_for_info ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
        </div>
      )
    }
    return <></>
  }

  const renderReceiverInfo = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <>
          <div className="flex gap-1">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="font-medium text-left">{t("receiver")}: {item?.buyer_for_info?.name}</span>
            <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
            <span className="flex-none">{item?.buyer_for_info?.phone_number ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
          </div>
          {item?.pos_info?.id &&
            <>
              <div className="flex justify-start gap-1">
                <div className="w-4 flex-none"></div>
                <span className="text-gray-500 text-start">{item?.pos_info?.name} - {item?.pos_info?.phone_number}</span>
              </div>
              <div className="flex justify-start text-start text-gray-500 gap-1">
                <div className="w-4 flex-none"></div>
                <span>{`${item?.pos_info?.address} ${item?.pos_info?.ward} ${item?.pos_info?.district} ${item?.pos_info?.province}`}</span>
              </div>
            </>
          }
        </>
      )
    }
    if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <>
          <div className="flex gap-1">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="font-medium text-left">{t("receiver")}: {item?.shipping_address?.address_infor?.name || t('no_information')}</span>
            <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
            <span className="flex-none">{isObject(item?.shipping_address?.address_infor) ? item?.shipping_address?.address_infor?.phone_number : t('no_information')}</span>
          </div>
          <div className="flex justify-start gap-1">
            <div className="w-4 flex-none"></div>
            <span className="text-gray-500 text-start">{item?.shipping_address?.address_infor?.address || t('no_information')}</span>
          </div>
          <div className="flex justify-start text-start text-gray-500 gap-1">
            <div className="w-4 flex-none"></div>
            <span>{item?.shipping_address?.address_infor?.ward ? `${item?.shipping_address?.address_infor?.ward} ${item?.shipping_address?.address_infor?.district} ${item?.shipping_address?.address_infor?.province}` : t('no_information')}</span>
          </div>
        </>
      )
    }
    return <></>
  }

  const isHideWarehouseProcessing = (state) => {
    if (state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED || state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED) {
      return true;
    }
    return false;
  }

  return <>
    <button className={classNames("w-full flex flex-col px-3 py-2 hover:shadow-md transition-all duration-300 gap-1 group2",
      { "bg-blue-50": item?.id === isViewDetail }
    )}
      disabled={!checkPermission(GroupCodeKey.order)?.find(x => x === PermissionShortKey.detailV2 || x === PermissionShortKey.detail)}

    >
      <div className="w-full flex justify-between gap-1.5 text-gray-700 text-lmd">
        {renderBuyerInfo()}
        {!isViewDetail && <div className="flex items-center gap-3 text-lmd font-medium">
          <div className="flex items-center">
            <div className="w-0 h-0 border-t-[20px] border-t-transparent  border-r-[6px] border-r-blue-50"></div>
            {item.type?.find(x => x === ORDER_TYPE.TYPE_POS) &&
              <div className="flex items-center gap-1 bg-blue-50  px-2 py-0.5 text-blue-300 flex-none">
                <span className="text-lmd">POS</span>
              </div>
            }
            {item.type?.find(x => x === ORDER_TYPE.TYPE_TELESALES) &&
              <div className="flex items-center gap-1 bg-blue-50 px-2 py-0.5 text-blue-300 flex-none">
                <span className="text-lmd">Telesale</span>
              </div>
            }
            <div className="w-0 h-0 border-b-[20px] border-b-transparent  border-l-[6px] border-l-blue-50"></div>
          </div>
        </div>}
      </div>
      <div className="w-full flex flex-row items-center justify-between">
        <div className={classNames("flex-none",
          { "w-1/3": !isViewDetail },
          { "w-full": isViewDetail })}>
          <div className="flex flex-col gap-1.5 text-lmd">
            {renderBuyerGiveInfo()}
            {renderReceiverInfo()}
          </div>
          <div className="flex items-center gap-1 text-lmd pt-1.5">
            <DropdownUserCreated item={item} />
          </div>
        </div>
        <div className="w-1/3 flex flex-none flex-col gap-1.5 text-lmd items-start justify-center text-gray-700">
          {(!isHideWarehouseProcessing(item?.state) &&  viewType === VIEW_ORDER_TYPE.SALE_ORDER && !isViewDetail && isObject(item?.assign_to_warehouse_info)) &&
            <>
              <span className="font-medium">{item?.assign_to_warehouse_info?.name}</span>
              <span className="text-gray-500">{item?.assign_to_warehouse_info?.address}</span>
              <span className="text-gray-500 line-clamp-1">{`${item?.assign_to_warehouse_info?.ward}, ${item?.assign_to_warehouse_info?.district}, ${item?.assign_to_warehouse_info?.province}`}</span>
            </>
          }
        </div>

        {!isViewDetail && <div className="w-1/3 flex items-center justify-center group2-hover:visible group2-focus-within:visible invisible">
          {renderButtonAction()}
        </div>}


        {!isViewDetail && <div className="w-1/3 h-[90%] flex flex-col justify-between items-end gap-3 text-lxs text-gray-700">
          <div className="flex flex-col h-full items-end">
            <span className="text-[18px] leading-[24px] text-gray-900 font-medium">{currencyFormat(Number(item?.value_total))} {CURRENCY_MONEY.VND}</span>
            {item?.is_payment_done == ORDER_PAYMENT_STATUS_GROUPS.NOT_DONE &&
              <span className="text-lmd text-end text-gray-700">{t("no_pay")}</span>
            }
            {item?.is_payment_done == ORDER_PAYMENT_STATUS_GROUPS.DONE &&
              <span className="text-lmd text-end text-gray-700">{t("pay_done")}</span>
            }
          </div>
          <div className="flex items-center gap-3 text-lmd text-gray-700">

            <div className="flex items-center gap-1">
              <IconBase icon="pos-outline" size={16} color={"currentColor"} />
              <span>{item?.pos_info?.name || "Telesales/ Chat"}</span>
            </div>
            {/* <div className="flex items-center gap-1">
            <IconBase icon="source-outline" size={16} color={"currentColor"} />
            <span>Zalo?</span>
          </div> */}
            <div className="flex items-center gap-1">
              <span>{item?.sale_order_item_total}</span>
              <IconBase icon="product-outline" size={16} color={"currentColor"} />
            </div>
          </div>
        </div>}
      </div>

    </button >
    {
      openModal.isOpen &&
      <ModalConfirmationDelete
        setOpen={value => setOpenModal({ type: openModal.type, isOpen: value })}
        openModal={openModal.isOpen}
        modalLabel={t('notification')}
        modalTitle={t('note')}
        modalContent={renderContentConfirmAction()}
        modalCancel={t('cancel2')}
        modalSave={t('confirm')}
        onClickSave={() => onConfirm()}
        onRefresh={onRefresh}
      />
    }
    <Modal
      zIndex={9999}
      closable={false}
      open={isOpenModalProduct}
      footer={null}
      onCancel={() => {
        setOpenModalProduct(false);
      }}
      className='ant-products-order'
    >
      <ModalProductsOrder item={item} productItem={item.sales_order_items} onCloseModal={(value) => setOpenModalProduct(value)} />
    </Modal>
  </>
})
