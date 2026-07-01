import { MenuProps, Modal, Tooltip } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { CreateModalProcessOrderProvider, ListWareHouseModalProvider, ProcessOrdersV3Context, ProcessOrdersV3ContextType } from "core-modules";
import { IOrderDetailV3, ORDER_PAYMENT_STATUS_GROUPS, OrderAPI, SALE_APPROVAL_STATE_V3, STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { cacheService } from "core-service";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ListActionProcessingOrder } from "src/modules/order/components/processing/list-action-processing-order";
import { DropdownUserCreated } from "src/modules/sale/components/orders/shared-order-component/dropdown-user-created";
import { Colors } from "web-assets";
import { hideLoading, isObject, showLoading } from "web-common";
import { ButtonAdd, CheckBox, IconBase, Toast } from "web-components";
import { ModalActionProcessTasks } from "../../containers/processing/modal-action-process/process-tasks/modal-process-tasks";
import { ModalAssignOrder } from "../../containers/processing/modal-assign-order/modal-one/modal-assign-order";
import "../../containers/processing/modal-assign-order/modal-one/modal-assign-order.css";
import { ModalEvictionHistory } from "../../containers/processing/modal-eviction-history/modal-eviction-history";
import "../../containers/processing/modal-eviction-history/modal-eviction-history.css";
import { ModalEvictionOrder } from "../../containers/processing/modal-eviction-order/modal-eviction-order";
import "../../containers/processing/modal-eviction-order/modal-eviction-order.css";
import { ModalProductsOrder } from "../../containers/processing/modal-products-order/modal-products-order";
import "../../containers/processing/modal-products-order/modal-products-order.css";
const { confirm } = Modal;

interface IProps {
  item: IOrderDetailV3;
}

export const ItemOrder = ({ item }: IProps) => {
  const [t] = useTranslation("process_order", { keyPrefix: "item_order" })
  const [closeModalProduct, onCloseModalProduct] = useState<boolean>(false);
  const [closeModalAssign, onCloseModalAssign] = useState<boolean>(false);
  const [closeModalEviction, onCloseModalEviction] = useState<boolean>(false);
  const [closeModalEvictionHistory, onCloseModalEvictionHistory] = useState<boolean>(false);
  const [openProcessTasks, setOpenProcesstasks] = useState<boolean>(false);
  const { setDataSelect, dataSelect, onRefresh } = useContext(ProcessOrdersV3Context) as ProcessOrdersV3ContextType;
  let { users } = cacheService
  const onPenModalProduct = (value) => onCloseModalProduct(value)

  const menus: MenuProps['items'] = [
    {
      key: 'assign_history',
      label: t('assign_history')
    }
  ];

  const onSelectType = (key, item) => {
    if (key = 'assign_history') {
      onCloseModalEvictionHistory(true);
    }
  }

  const onSelect = async () => {
    // let pass = await validateRule()
    // if (pass) {
    if (dataSelect.find(x => x === item)) {
      setDataSelect(dataSelect.filter(x => x != item));
    } else {
      setDataSelect([...dataSelect, item]);
    }
    // }
  }

  const onConfirmCancel = async () => {
    showLoading()
    let res = await OrderAPI.cancelOrder(item.id)
    hideLoading();
    if (res.Status) {
      Toast(res.Message, "success");
      onRefresh()
    } else {
      Toast(res.Message || "", "error");
    }
  }

  const onCancelOrder = async () => {
    confirm({
      title: t("warning_cancel_order"),
      content: t('confirm_cancel_title'),
      onOk() {
        onConfirmCancel();
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  }

  const menuAction = [
    {
      key: 1,
      actionName: "see_order",
      icon: <IconBase icon="eye-outline" size={16} />,
      label: t("see_order"),
      onClick: () => {
        onCloseModalProduct(true)
      },
    },
    {
      key: 2,
      actionName: "eviction",
      icon: <IconBase icon="undo-outline" size={16} />,
      label: t("eviction"),
      onClick: () => {
        onCloseModalEviction(true)
      },
    },
    {
      key: 3,
      actionName: "manage",
      icon: <IconBase icon="show-outline" size={16} />,
      label: t("manage"),
      onClick: () => {
        onCloseModalAssign(true)
      },
    },
    {
      key: 4,
      actionName: "process_tasks",
      icon: <IconBase icon="more-outline" size={16} />,
      label: t("process_tasks"),
      onClick: (e) => {
        setOpenProcesstasks(true)
      },
    },
    {
      key: 5,
      actionName: "cancel_order",
      icon: <IconBase icon="close-outline" size={16} />,
      label: t("cancel_order"),
      onClick: (e) => {
        onCancelOrder()
      },
    },
  ]




  let groupKey = {
    "STATE_NEW": ["see_order", "manage", "process_tasks", "cancel_order"],
    "STATE_WAITING_RESPONSE": ["see_order", "eviction", "process_tasks", "cancel_order"],
    "STATE_REJECTED": ["see_order", "manage", "process_tasks", "cancel_order"],
    "STATE_REVOKED": ["see_order", "manage", "process_tasks", "cancel_order"],
    "STATE_ACCEPTED": ["see_order"],
    "STATE_CANCELLED": ["see_order"],
  }

  const handleClickItemAction = () => {
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW) {
      if (Boolean(item.approval_configs?.order_need_approval)) {
        if (item.sale_approval_state === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED) {
          return onCloseModalAssign(true)
        } else {
          return onCloseModalProduct(true)
        }
      }
      if (!Boolean(item.approval_configs?.order_need_approval)) {
        return onCloseModalAssign(true)
      }
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW) {
      return onCloseModalAssign(true)
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE) {
      return onCloseModalEviction(true)
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED) {
      return onCloseModalAssign(true)
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED) {
      return onCloseModalAssign(true)
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED) {
      return onCloseModalProduct(true)
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED) {
      return onCloseModalProduct(true)
    }
    return "printer-outline"
  }

  const returnButtonLabel = () => {
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW) {
      if (Boolean(item.approval_configs?.order_need_approval)) {
        if (item?.sale_approval_state === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED) {
          return t("manage")
        } else {
          return t("see_order")
        }
      }
      if (!Boolean(item.approval_configs?.order_need_approval)) {
        return t("manage")
      }
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE) {
      return t("eviction")
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED) {
      return t("manage")
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED) {
      return t("manage")
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED) {
      return t("see_order")
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED) {
      return t("see_order")
    }
    return t("manage")
  }

  const returnIconLeft = () => {
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW) {
      if (Boolean(item.approval_configs?.order_need_approval)) {
        if (item?.sale_approval_state === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL) {
          return "printer-outline"
        } else {
          return "eye-outline"
        }
      }
      if (!Boolean(item.approval_configs?.order_need_approval)) {
        return "printer-outline"
      }
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE) {
      return "undo-outline"
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED) {
      return "printer-outline"
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED) {
      return "printer-outline"
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED) {
      return "eye-outline"
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED) {
      return "eye-outline"
    }
    return "printer-outline"
  }

  const returenMenuList = () => {
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW) {
      if (Boolean(item.approval_configs?.order_need_approval)) {
        if (item?.sale_approval_state === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED) {
          return menuAction.filter(x => groupKey.STATE_NEW.includes(x.actionName))
        } else {
          return menuAction.filter(x => groupKey.STATE_NEW.filter(y => y != "manage").includes(x.actionName))
        }
      }
      if (!Boolean(item.approval_configs?.order_need_approval)) {
        return menuAction.filter(x => groupKey.STATE_NEW.includes(x.actionName))
      }
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE) {
      return menuAction.filter(x => groupKey.STATE_WAITING_RESPONSE.includes(x.actionName))
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED) {
      return menuAction.filter(x => groupKey.STATE_REJECTED.includes(x.actionName))
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED) {
      return menuAction.filter(x => groupKey.STATE_REVOKED.includes(x.actionName))
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED) {
      return menuAction.filter(x => groupKey.STATE_ACCEPTED.includes(x.actionName))
    }
    if (item.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED) {
      return menuAction.filter(x => groupKey.STATE_CANCELLED.includes(x.actionName))
    }
    return []
  }

  const renderOrderState = () => {
    switch (item?.state) {
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW:
        return { label: t("new"), color: "text-blue-600" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE:
        return { label: t("waiting_response_status"), color: "text-orange-400" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED:
        return { label: t("rejected"), color: "text-red-300" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED:
        return { label: t("rollbacked"), color: "text-red-300" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED:
        return { label: t("cancel_status"), color: "text-gray-500" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED:
        return { label: t("accept_status"), color: "text-green-500" }
      default:
        return { label: t("waiting_response_status"), color: "text-orange-400" }
    }
  }


  // render thông tin người mua
  const renderBuyerInfo = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <div
          className="flex items-center text-llg text-gray-900 cursor-pointer"
          onClick={() => window.open("/order/order_processing/" + item.id, '_blank')}
        >
          <span className="font-medium">#{item?.code}</span>
          <span className="font-medium px-1">-</span>
          <span className="font-medium line-clamp-1">{item?.buyer_for_info?.name}</span>
          <span className="inline-block w-[1px] h-5 bg-gray-200 mx-2">{""}</span>
          <span className="line-clamp-1">{item?.buyer_for_info?.phone_number ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
          <span className={`${renderOrderState()?.color} font-medium mx-3`}>({renderOrderState()?.label})</span>
        </div>
      )
    }
    return (
      <div
        className="flex items-center text-llg text-gray-900 cursor-pointer"
        onClick={() => window.open("/order/order_processing/" + item.id, '_blank')}>
        <span className="font-medium">#{item?.code}</span>
        <span className="font-medium px-1">-</span>
        {item?.buyer_info?.name && <span className="text-gray-500 px-1">{t("buyer") + " "}:</span>}
        <span className="font-medium line-clamp-1">{item?.buyer_info?.name}</span>
        <span className="inline-block w-[1px] h-5 bg-gray-200 mx-2">{" "}</span>
        <span className="line-clamp-1">{item?.buyer_info?.phone_number}</span>
        <span className={`${renderOrderState()?.color} font-medium mx-3`}>({renderOrderState()?.label})</span>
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

  return <>
    <button className={classNames("px-1.5 py-1.5  w-full flex flex-row items-start space-x-2 hover:shadow-sm", { 'bg-blue-50': !!dataSelect.find((x) => x.id === item.id)! })}
    >
      <CheckBox onChange={(value, e) => {
        onSelect()
        e.stopPropagation()
      }}
        checked={!!dataSelect.find((x) => x === item)!}
        size="md"
      />
      <div className="py-1 group2 flex flex-col items-start w-full">
        <div className="w-full flex justify-between gap-1.5 text-gray-700 text-lmd">
          {renderBuyerInfo()}
          <div className="flex flex-row items-center space-x-2">
            <div className="flex items-center">
              <div className="w-0 h-0 border-t-[20px] border-t-transparent  border-r-[6px] border-r-blue-50"></div>
              {item.type?.find(x => x === ORDER_TYPE.TYPE_POS) &&
                <div className="flex items-center gap-1 bg-blue-50  px-2 py-0.5 text-blue-300 flex-none">
                  <span className="text-lmd font-medium">POS</span>
                </div>
              }
              {item.type?.find(x => x === ORDER_TYPE.TYPE_TELESALES) &&
                <div className="flex items-center gap-1 bg-blue-50 px-2 py-0.5 text-blue-300 flex-none">
                  <span className="text-lmd font-medium">Telesale</span>
                </div>
              }
              <div className="w-0 h-0 border-b-[20px] border-b-transparent  border-l-[6px] border-l-blue-50"></div>
            </div>
          </div>
        </div>
        <div className="flex w-full gap-6 justify-between">
          <div className="flex flex-col w-1/3">
            {renderBuyerGiveInfo()}
            {renderReceiverInfo()}
          </div>
          {isObject(item?.assign_to_warehouse_info) &&
            <div className="flex flex-col flex-1 items-start w-1/3 mt-[22px]">
              <span className="font-medium">{item?.assign_to_warehouse_info?.name}</span>
              <span className="text-gray-500">{item?.assign_to_warehouse_info?.address}</span>
              <span className="text-gray-500 line-clamp-1">{`${item?.assign_to_warehouse_info?.ward}, ${item?.assign_to_warehouse_info?.district}, ${item?.assign_to_warehouse_info?.province}`}</span>
            </div>
          }
          <div className="flex flex-row w-[140px] flex-none items-center justify-center">
            <button onClick={(e) => e.stopPropagation()} className="flex flex-row space-x-2 items-center rounded-[2px] px-3 py-2
                        group2-hover:visible group2-focus-within:visible invisible"
            >
              <ButtonAdd
                menus={returenMenuList()}
                onClick={() => { handleClickItemAction() }}
                size="small"
                iconLeft={returnIconLeft()}
                label={returnButtonLabel()}
                template="ActionBlueOutline"
              />
            </button>
          </div>
          <div className="flex flex-col w-1/4 text-end mt-[22px]">
            <span className="text-[18px] leading-[24px] font-medium text-gray-900">{currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}</span>
            {item.is_payment_done == ORDER_PAYMENT_STATUS_GROUPS.NOT_DONE &&
              <span className="text-lmd text-gray-700">{t("no_pay")}</span>
            }
            {item.is_payment_done == ORDER_PAYMENT_STATUS_GROUPS.DONE &&
              <span className="text-lmd text-gray-700">{t("pay_done")}</span>
            }
          </div>
        </div>
        <div className="flex flex-row justify-between w-full">
          <div className="flex w-1/2 items-center gap-6 py-1.5">
            {/* {item?.shipping_type == SHIPPING_TYPE.AT_WAREHOUSE && item.receive_at_warehouse_info &&
                                    <div className="text-start  flex flex-col">
                                        <Tooltip title={t("buyer_name")}>
                                            <span className="">  <IconBase icon="profile-outline" size={12} color={"currentColor"} /> {item.buyer_name} - {item.buyer_phone_number}</span>
                                        </Tooltip>
                                        <Tooltip title={t("receiver_address")}>
                                            <span className="line-clamp-1"><IconBase icon="building-outline" size={12} color={"currentColor"} /> {item.receive_at_warehouse_info?.address}, {item.receive_at_warehouse_info?.ward?.name} {item.receive_at_warehouse_info?.district?.name}, {item.receive_at_warehouse_info?.province?.name}</span>
                                        </Tooltip>
                                    </div>} */}
            {/* {item.shipping_type == SHIPPING_TYPE.BY_VENDOR &&
                                    <div className="text-start flex flex-col">
                                        <Tooltip title={t("buyer_name")}>
                                            <div className="flex flex-row items-center text-gray-700 space-x-1">
                                                <IconBase icon="profile-outline" size={12} color={"currentColor"} />
                                                <span> <span className="font-medium">{item.shipping_address?.name} </span> - {item.shipping_address?.phone_number}</span>
                                            </div>
                                        </Tooltip>
                                        <Tooltip title={t("receiver_address")}>
                                            <div className="flex flex-row items-center text-gray-700  space-x-1">
                                                <IconBase icon="building-outline" size={12} color={"currentColor"} />
                                                {item.type?.find(x => x === ORDER_TYPE.TYPE_POS) ? <span>{t('no_information')}</span> :
                                                    <span>{item.shipping_address?.address}, {item.shipping_address?.ward}, {item.shipping_address?.district}, {item.shipping_address?.province} </span>
                                                }

                                            </div>
                                        </Tooltip>
                                    </div>
                                } */}

            {/* {item.shipping_type == SHIPPING_TYPE.AT_STORE && item.receive_at_pos_info &&
                                    <div className="text-start flex flex-col">
                                        <Tooltip title={t("buyer_name")}>
                                            <span className="">  <IconBase icon="profile-outline" size={12} color={"currentColor"} /> {item.buyer_name} - {item.buyer_phone_number}</span>
                                        </Tooltip>
                                        <Tooltip title={t("receiver_address")}>
                                            <span><IconBase icon="building-outline" size={12} color={"currentColor"} /> {item.receive_at_pos_info?.address},{item.receive_at_pos_info?.ward} {item.receive_at_pos_info?.district}, {item.receive_at_pos_info?.province}</span>
                                        </Tooltip>
                                    </div>} */}

            <DropdownUserCreated item={item} />
            <div className=" flex flex-row text-gray-700 space-x-3 items-start">
              {item.is_pos_order ?
                <Tooltip title={t("pos")}>
                  <div className="flex flex-row space-x-1 items-center">
                    <IconBase icon="pos-outline" size={16} color={"currentColor"} />
                    <span className="text-left"> {item.pos_info?.name}</span>
                  </div>
                </Tooltip> : <Tooltip title={t("Telesales")}>
                  <div className="flex flex-row space-x-1 items-center">
                    <IconBase icon="pos-outline" size={16} color={"currentColor"} />
                    <span className="text-left">Telesales/ Chat</span>
                  </div>
                </Tooltip>

              }
              <button onClick={(e) => { onCloseModalProduct(true); e.stopPropagation() }} className="flex flex-row space-x-1 items-center">
                <span> {item?.sale_order_item_total} </span>
                <IconBase icon="product-outline" size={16} color={"currentColor"} />
              </button>
            </div>
          </div>
          {<ListActionProcessingOrder taskInfo={item?.task_info} />}
        </div>
      </div>
    </button >
    <Modal
      zIndex={9999}
      closable={false}
      open={closeModalProduct}
      footer={null}
      onCancel={() => {
        onCloseModalProduct(false);
      }}
      className='ant-products-order'
    >
      <ModalProductsOrder item={item} productItem={item.sales_order_items} onCloseModal={(value) => onCloseModalProduct(value)} />
    </Modal>
    {
      closeModalAssign &&
      <Modal
        closable={false}
        open={closeModalAssign}
        footer={null}
        onCancel={() => {
          onCloseModalAssign(false);
        }}
        className='ant-assign-order'
      >
        <ListWareHouseModalProvider items={[item]}>
          <ModalAssignOrder orderItem={item} contextParent={ProcessOrdersV3Context} onCloseModal={(value) => onCloseModalAssign(value)} />
        </ListWareHouseModalProvider>
      </Modal>
    }

    <Modal
      closable={false}
      open={closeModalEviction}
      footer={null}
      onCancel={() => {
        onCloseModalEviction(false);
      }}
      className='ant-eviction-order'
    >
      <ListWareHouseModalProvider>
        <ModalEvictionOrder orderItem={item} onRefresh={onRefresh} onCloseModal={(value) => onCloseModalEviction(value)} />
      </ListWareHouseModalProvider>
    </Modal>

    <Modal
      closable={false}
      open={closeModalEvictionHistory}
      footer={null}
      onCancel={() => {
        onCloseModalEvictionHistory(false);
      }}
      className='ant-eviction-history'
    >
      <ModalEvictionHistory onCloseModal={(value) => onCloseModalEvictionHistory(value)} />
    </Modal>
    {
      openProcessTasks &&
      <Modal
        closable={false}
        open={openProcessTasks}
        footer={null}
        onCancel={() => {
          setOpenProcesstasks(false);
        }}
        className='ant-action-process-tasks'
      >
        <CreateModalProcessOrderProvider id={item.id} >
          <ModalActionProcessTasks contextParent={ProcessOrdersV3Context} onPenModalProduct={onPenModalProduct} item={item} onCloseModal={(value) => setOpenProcesstasks(value)} />
        </CreateModalProcessOrderProvider>
      </Modal>
    }
  </>
}

export const OrderProcessingItem = ({ item }) => {
  return (<div>
    <Tooltip title={item.label} placement="bottom">
      <div className={`h-8 w-8 flex flex-none items-center justify-center rounded-full cursor-pointer ${item.isChecked ? `${item.bgColor} ${item.textColor}` : "bg-gray-50 text-gray-500"}`}>
        <IconBase icon={item?.key} size={20} color={"currentColor"} />
      </div>
    </Tooltip>
  </div >)
}
