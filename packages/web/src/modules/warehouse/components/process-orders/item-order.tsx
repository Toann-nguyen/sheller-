import { Modal } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { AcceptOrderInWarehouseProvider, ListWareHouseModalProvider, WarehouseSaleOrdersContextType } from "core-modules";
import { IOrderV3, WAREHOUSE_PROCESSING_STATE } from "core-server";
import { cacheService } from "core-service";
import { isObject } from "lodash";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalConfirmationDelete } from "src/based/components/custom/modal-confirmation-delete";
import { ListActionProcessingOrder } from "src/modules/order/components/processing/list-action-processing-order";
import { ModalProductsOrder } from "src/modules/order/containers/processing/modal-products-order/modal-products-order";
import { DropdownUserCreated } from "src/modules/sale/components/orders/shared-order-component/dropdown-user-created";
import { Colors } from "web-assets";
import { ButtonAdd, CheckBox, IconBase } from "web-components";
import { ModalApproveOrder } from "../../containers/process-orders/modal-approve-order/modal-approve-order";
import "../../containers/process-orders/modal-approve-order/modal-approve-order.css";
import { ModalDenyOrder } from "../../containers/process-orders/modal-deny-order/modal-deny-order";
import "../../containers/process-orders/modal-deny-order/modal-deny-order.css";
import "../../containers/process-orders/modal-products-order/modal-products-order.css";


interface IProps {
  item: IOrderV3;
  context: any
}

// Item Order cho kho
export const ItemOrder = ({ item, context }: IProps) => {
  const { dataSelect, setDataSelect, onRefresh, handleReceiptionOrder } = useContext(context) as WarehouseSaleOrdersContextType
  const [t] = useTranslation("warehouse-process-order", { keyPrefix: "item_order" })
  const [closeModalProduct, onCloseModalProduct] = useState<boolean>(false);
  const [closeModalDeny, onCloseModalDeny] = useState<boolean>(false);
  const [isApprove, setApprove] = useState<boolean>(false)
  const [isOpenModalReception, setOpenModalReception] = useState(false);
  let { users } = cacheService

  const handleChange = (item) => {
    if (dataSelect.find((x) => x === item)) {
      setDataSelect(dataSelect.filter((x) => x.id !== item.id));
    } else setDataSelect([...dataSelect, item]);
  }

  const menuAction = [
    {
      key: 2,
      icon: <IconBase icon="close-outline" size={12} color={"currentColor"} />,
      label: t("deny"),
      onClick: (e) => {
        onCloseModalDeny(true)
      },
    },
  ]

  const handleConfirmReception = async () => {
    return await handleReceiptionOrder(item)
  }

  const renderOrderWarehouseProcessingState = () => {
    switch (item?.warehouse_processing_state) {
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_NEW:
        return { label: t("new"), color: "text-blue-600" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING:
        return { label: t("waiting_accept_status"), color: "text-orange-400" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_REJECTED:
        return { label: t("rejected"), color: "text-red-300" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_REVOKED:
        return { label: t("rollbacked"), color: "text-red-300" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_ACCEPTED:
        return { label: t("accept_status"), color: "text-green-500" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_DONE:
        return { label: t("done"), color: "text-green-500" }
      default:
        return { label: t(""), color: "" }
    }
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

  const renderAddress = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <div className="text-lmd">
          <div className="flex gap-1 items-center text-gray-500">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="text-gray-500 text-start">{item?.pos_info?.name} - {item?.pos_info?.phone_number}</span>
          </div>
          <div className="flex justify-start text-start text-gray-500 gap-1">
            <div className="w-4 flex-none"></div>
            <span>{`${item?.pos_info?.address} ${item?.pos_info?.ward} ${item?.pos_info?.district} ${item?.pos_info?.province}`}</span>
          </div>
        </div>
      )
    }
    if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <div>
          <div className="flex gap-1 items-center text-gray-500 text-lmd">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="text-left">{item?.shipping_address?.address_infor?.address || t('no_information')}</span>
          </div>
          <div className="flex justify-start text-start text-gray-500 gap-1">
            <div className="w-4 flex-none"></div>
            <span>{item?.shipping_address?.address_infor?.ward ? `${item?.shipping_address?.address_infor?.ward} ${item?.shipping_address?.address_infor?.district} ${item?.shipping_address?.address_infor?.province}` : t('no_information')}</span>
          </div>
        </div>
      )
    }
    return <></>
  }

  const renderBuyerInfo = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <div
          className="flex items-center text-llg text-gray-900"
          onClick={() => window.open("/warehouses/order_processing/" + item.id, '_blank')}
        >
          <span className="font-medium">#{item?.code}</span>
          <span className="font-medium px-1">-</span>
          <span className="font-medium line-clamp-1">{item?.buyer_for_info?.name}</span>
          <span className="inline-block w-[1px] h-5 bg-gray-200 mx-2">{""}</span>
          <span className="line-clamp-1">{item?.buyer_for_info?.phone_number ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
          <span className={`${renderOrderWarehouseProcessingState()?.color} font-medium`}>({renderOrderWarehouseProcessingState()?.label})</span>
        </div>
      )
    }
    return (
      <div
        className="flex items-center text-llg text-gray-900"
        onClick={() => window.open("/warehouses/order_processing/" + item.id, '_blank')}
      >
        <span className="font-medium">#{item?.code}</span>
        <span className="font-medium px-1">-</span>
        {item?.buyer_info?.name && <span className="text-gray-500 px-1">{t("buyer") + " "}:</span>}
        <span className="font-medium line-clamp-1">{item?.buyer_info?.name}</span>
        <span className="line-clamp-1 p-1">{item?.buyer_info?.phone_number}</span>
        <span className={`${renderOrderWarehouseProcessingState()?.color} font-medium`}>({renderOrderWarehouseProcessingState()?.label})</span>
      </div>
    )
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


  return <button className={classNames("px-1.5 py-1.5 w-full flex flex-row items-start space-x-2", { "bg-blue-50": !!dataSelect.find((x) => x.id === item.id)! })}
  >
    <CheckBox
      onChange={(value, e) => {
        e.stopPropagation();
        handleChange(item)
      }}
      checked={!!dataSelect.find((x) => x === item)!}
      size="md"
    />

    <div className="py-1 group2 flex flex-col items-start w-full gap-1">
      <div className="w-full flex justify-between gap-1.5 text-gray-700 text-lmd">
        {/* <div
          className="flex items-center text-llg text-gray-900 gap-1"
          onClick={() => window.open("/warehouses/order_processing/" + item.id, '_blank')}
        >
          <span className="font-medium">#{item?.code}</span>
          <span className={`${renderOrderWarehouseProcessingState()?.color} font-medium`}>({renderOrderWarehouseProcessingState()?.label})</span>
        </div> */}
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
      <div className="flex w-full gap-6 justify-between items-center">
        <div className="flex flex-col w-1/3 gap-1">
          {renderBuyerGiveInfo()}
          {/* {renderAddress()} */}
            {renderReceiverInfo()}
        </div>
        {item?.warehouse_processing_state === WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING &&
          <div className="flex flex-row w-[140px] flex-none items-center justify-center">
            <button onClick={(e) => e.stopPropagation()} className="flex flex-row space-x-2 items-center rounded-[2px] px-3 py-2
                      group2-hover:visible group2-focus-within:visible invisible"
            >
              <ButtonAdd
                menus={menuAction}
                onClick={() => { setOpenModalReception(true) }}
                size="small"
                iconLeft={"done-outline"}
                label={t('reception')!}
                template="ActionBlueOutline"
              />
            </button>
          </div>
        }

        <div className="flex flex-col w-1/4 text-end ">
          <span className="text-[18px] leading-[24px] font-medium text-gray-900">{currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}</span>
        </div>
      </div>
      <div className="flex flex-row justify-between w-full text-lmd text-gray-700">
        <div className="flex w-1/2 items-center gap-6">
          <DropdownUserCreated item={item} />
          {item.is_pos_order ?
            <div className="flex flex-row space-x-1 items-center">
              <IconBase icon="pos-outline" size={16} color={"currentColor"} />
              <span className="text-left"> {item.pos_info?.name}</span>
            </div>
            :
            <div className="flex flex-row space-x-1 items-center">
              <IconBase icon="pos-outline" size={16} color={"currentColor"} />
              <span className="text-left">Telesales/ Chat</span>
            </div>

          }
          <button className="flex flex-row space-x-1 items-center">
            <span> {item?.sale_order_item_total} </span>
            <IconBase icon="product-outline" size={16} color={"currentColor"} />
          </button>
        </div>
        <div className="flex gap-2 items-center justify-between">
          {<ListActionProcessingOrder
            taskInfo={item?.task_info}
            isWarehouse={true}
          />}
        </div>
      </div>
    </div>
    <Modal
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

    <Modal
      closable={false}
      open={closeModalDeny}
      footer={null}
      onCancel={() => {
        onCloseModalDeny(false);
      }}
      className='ant-deny-order'
    >
      <ListWareHouseModalProvider>
        <ModalDenyOrder
          orderItem={item}
          onCloseModal={(value) => onCloseModalDeny(value)}
          onRefresh={onRefresh}
        />
      </ListWareHouseModalProvider>
    </Modal>

    <Modal
      closable={false}
      open={isApprove}
      footer={null}
      onCancel={() => {
        setApprove(false);
      }}
      className='approve-modal'
    >
      <AcceptOrderInWarehouseProvider id={item.id} >
        <ModalApproveOrder context={context} item={item} onCloseModal={(value) => setApprove(value)} />
      </AcceptOrderInWarehouseProvider>
    </Modal>
    {isOpenModalReception &&
      <ModalConfirmationDelete
        setOpen={setOpenModalReception}
        openModal={isOpenModalReception}
        modalLabel={t('notification')}
        modalTitle={t('note')}
        modalContent={t('are_you_sure_you_want_to_accept_the_order', { orderCode: item?.code })}
        modalCancel={t('cancel2')}
        modalSave={t('confirm')}
        onRefresh={onRefresh}
        onClickSave={() => handleConfirmReception!()}
      />}
  </button >
}
