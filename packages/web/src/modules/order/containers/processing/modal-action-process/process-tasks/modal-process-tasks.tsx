import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { ProcessOrdersV3ContextType, useCreateModalProcessOrderContext } from "core-modules";
import { IOrderDetailV3, ORDER_PAYMENT_STATUS_GROUPS } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ListActionProcessingOrderLabel } from "src/modules/order/components/processing/list-action-processing-order-label";
import { Colors } from "web-assets";
import { dataProductCharacteristic } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { DropdownProductOrder } from "../../../dropdown-product-order/drop-down-product-order";
import { InfoOrderV3 } from "./infor-order-v3";
import './modal-process-tasks.css';
interface IProps {
  onPenModalProduct: (value: boolean) => void
  onCloseModal: (value: boolean) => void
  item: IOrderDetailV3;
  contextParent: any
}

export const ModalActionProcessTasks = observer(({ item, onCloseModal, onPenModalProduct, contextParent }: IProps) => {
  const { onRefresh } = useContext(contextParent) as ProcessOrdersV3ContextType;
  const [t] = useTranslation("process_order", { keyPrefix: "modal_action_process" })
  const { bills, dataOrder, updateActionOrder, clearData, selectWarehouse, selectPayment, selectShipping } = useCreateModalProcessOrderContext();
  const [isOpenDropdownProductOrder, setOpenDropdownProductOrder] = useState<boolean>(false);
  const dataWarehouseCheckbox = [
    { id: 1, label: t("check") },
    { id: 2, label: t("packing") },
    { id: 3, label: t("export") },
    { id: 4, label: t("notes_packages") },
    { id: 5, label: t("receiver_warehouse") },
  ]
  const dataPaymentCheckbox = [
    { id: 1, label: t("check_COD_with_DVVC") },
    { id: 2, label: t("request_a_vat_invoice") },
    { id: 3, label: t("check_account") }
  ]
  const dataShippingCheckbox = [
    { id: 1, label: t("hand_over") },
    { id: 2, label: t("check_shipping") },
    { id: 3, label: t("check_return") }
  ]

  const onHandOver = async () => {
    try {
      let res;
      res = await updateActionOrder(item.id!, item.pay_type!)
      if (res?.status) {
        Toast(res?.message, 'success');
        onRefresh();
      } else {
        Toast(res.message, 'error');
      }
    }
    catch (error) {
      console.log(error)
    }
  }

  let numberOfUnit = useMemo(() => {
    let arrayUnit = new Set();
    item.sales_order_items?.forEach((x) => {
      x.counting_units?.forEach(el => {
        arrayUnit.add(el.id!)
      })
    })
    return arrayUnit.size
  }, [item.sales_order_items]);

  // render thông tin người mua
  const renderBuyerInformation = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <span className="font-medium pb-2 text-llg text-gray-900">
          #{item.code} - {item.buyer_for_info?.name} - {item.buyer_for_info?.phone_number} {" "}
          <span className="font-normal text-lxs text-gray-700">({moment(item.created_at).format("DD/MM/YYYY")})
          </span>
        </span>
      )
    }
    if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <span className="font-medium pb-2 text-llg text-gray-900">
          #{item.code} - {item.buyer_info?.name} - {item.buyer_info?.phone_number} {" "}
          <span className="font-normal text-lxs text-gray-700">({moment(item.created_at).format("DD/MM/YYYY")})
          </span>
        </span>
      )
    }
    return <></>
  }

  const renderReceiverInformation = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      <div className="text-start flex flex-col gap-1">
        <span className="text-lxs text-gray-900">
          {t("receiver")}:
          {" "}
          <span className="font-medium">{item.buyer_for_info?.name} - {item?.buyer_for_info?.phone_number ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
        </span>
        <span className="text-lxs text-gray-700">
          {t("address")}:
          {" "}
          <span> {item.pos_info?.address},{item.pos_info?.ward}, {item.pos_info?.district}, {item.pos_info?.province}</span>
        </span>
      </div>
    }
    if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <div className="text-start flex flex-col gap-1">
          <span className="text-lxs text-gray-900">
            {t("receiver")}:
            {" "}
            <span className="font-medium">{item.shipping_address?.address_infor?.name} - {item.shipping_address?.address_infor?.phone_number}</span>
          </span>
          <span className="text-lxs text-gray-700">
            {t("address")}:
            {" "}
            <span> {item.shipping_address?.address_infor?.address},{item.shipping_address?.address_infor?.ward}, {item.shipping_address?.address_infor?.district}, {item.shipping_address?.address_infor?.province}</span>
          </span>
        </div>
      )
    }
    return <></>
  }

  const getUniqueCharacteristics = (salesOrderItems) => {
    const allCharacteristics = salesOrderItems?.flatMap(item => item.characteristics);
    const uniqueCharacteristics = [...new Set(allCharacteristics)];

    return uniqueCharacteristics.map(characteristicId => {
      const characteristic = dataProductCharacteristic.find(item => item.id === characteristicId);
      return characteristic ? { icon: characteristic.icon, label: characteristic.label } : null;
    }).filter(item => item !== null);
  };

  return <>
    <div className='flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>#{item.code} - {t('process_order')}</span>
          <div className="flex items-center gap-3">
            <span className="text-lmd text-gray-700">{`${t('point_of_sale')}: ${item?.is_pos_order ? item?.pos_info?.name : "Telesales/ Chat"}`}</span>
            <button onClick={() => {
              onCloseModal(false)
            }}
            >
              <IconBase icon='close-outline' size={20} color={Colors.black} />
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-row w-full h-full">
        <div className="w-full bg-blue-50 m-4">
          <div className="flex gap-3 justify-between p-3">
            <div className="w-2/3 flex flex-col">
              {renderBuyerInformation()}
              {renderReceiverInformation()}
            </div>
            <div className="w-1/2 flex justify-between">
              <div className="flex flex-col">
                <div className="flex flex-row space-x-2">
                  <button
                    className="flex items-center space-x-1 text-gray-700 text-md">
                    <span>{item.sales_order_items!.length} <span className="text-lxs text-gray-500">{t("product")} </span> </span>
                    <span>{numberOfUnit}  <span className="text-lxs text-gray-500">{t("unit")} </span> </span>
                    <DropdownProductOrder
                      isOpen={isOpenDropdownProductOrder}
                      setOpen={setOpenDropdownProductOrder}
                      products={item?.sales_order_items ?? []}
                    />
                  </button>

                </div>

                {/* Đặc điểm hàng hóa */}
                <div className="w-full flex-none flex flex-row flex-wrap gap-x-2 text-gray-700 py-1">
                  {getUniqueCharacteristics(item?.sales_order_items)?.map((x, index) => <div className="flex-none ml-0">
                    <IconBase key={index} icon={x.icon} size={12} color={"currentColor"} />
                  </div>)}
                </div>

              </div>
              <div className="w-1/3 flex-none flex flex-col items-end space-y-2">
                <div className="flex space-x-2">
                  {item.type?.includes(ORDER_TYPE.TYPE_POS) &&
                    <div className="px-3 ">
                      <span className="text-lmd font-medium text-blue-300">POS</span>
                    </div>
                  }

                  {item.type?.includes(ORDER_TYPE.TYPE_TELESALES) &&
                    <div className="px-3 ">
                      <span className="text-lmd font-medium text-blue-300">Telesale</span>
                    </div>
                  }
                </div>
                <div className="flex flex-col gap-1 w-full text-end text-lmd text-gray-900">
                  <span className="font-medium ">{currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}</span>
                  {item.is_payment_done == ORDER_PAYMENT_STATUS_GROUPS.NOT_DONE &&
                    <span className="text-lmd text-gray-700">{t("no_pay")}</span>
                  }
                  {item.is_payment_done == ORDER_PAYMENT_STATUS_GROUPS.DONE &&
                    <span className="text-lmd text-gray-700">{t("pay_done")}</span>
                  }
                </div>
              </div>
            </div>
          </div>
          <InfoOrderV3 order={item} bills={bills} />
        </div>
      </div>
      <div className="px-4 pb-4 flex flex-col text-gray-700 gap-1.5">
        <span className="text-llg font-medium mb-[2px]">{t("thinks_to_do")}</span>
        <ListActionProcessingOrderLabel data={item} dataOrder={dataOrder} />
      </div>
      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase
          template='ActionBase'
          size='xs'
          label={t('cancel') || ''}
          onClick={() => {
            clearData()
            onCloseModal(false)
          }}
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('done') || ''}
          iconLeft="complete"
          onClick={() => {
            onHandOver()
          }}
        />
      </div>
    </div>
  </>

})

