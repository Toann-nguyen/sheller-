import { Tooltip } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { ListWareHousesModalContext } from "core-modules";
import { IOrderRevoke, IOrderV3, REJECT_REASON_TYPE } from "core-server";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownUserCreated } from "src/modules/sale/components/orders/shared-order-component/dropdown-user-created";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, RadioGroup } from "web-components";
import './modal-mass-deny-order.css';

interface IProps {
  dataSelect: IOrderV3[]
  onCloseModal: (value: boolean) => void;
  onRefresh?: () => void;
}

export const ModalMassDenyOrder = observer(({ onCloseModal, dataSelect, onRefresh }: IProps) => {
  const [t] = useTranslation("warehouse-process-order", { keyPrefix: "modal_deny_order" });
  let { users } = cacheService
  const [reason, setReason] = useState<string>();
  const [reasonType, setReasonType] = useState<REJECT_REASON_TYPE>();
  const [reasonTypeError, setReasonTypeError] = useState<string>()
  const context = useContext(ListWareHousesModalContext);

  const denyPurpose = [
    { value: 1, label: t("good_run_out") },
    { value: 2, label: t("no_longer_business") },
    { value: 3, label: t("higher_shipping_fee") },
    { value: 4, label: t("other") },
  ]

  const getIds = (array: IOrderV3[]): number[] => {
    return array.map(item => item.id).filter((id): id is number => id !== undefined);
  }

  const handleEvictionOrder = async () => {
    if (!reasonType) {
      setReasonTypeError(t('reason_type_error')!)
      return
    }
    let params: IOrderRevoke = {
      order_ids: getIds(dataSelect),
      reason: reason,
      reason_type: reasonType
    }
    let res: any = await context?.onDenyOrder(params);
    if (res.status) {
      onCloseModal(false);
      clearState();
      onRefresh && onRefresh()!;
    }
  }

  const handleCloseModal = () => {
    onCloseModal(false);
    clearState();
  }

  const clearState = () => {
    setReason(undefined);
    setReasonType(undefined);
    setReasonTypeError(undefined);
  }



  const renderBuyerInfo = (item) => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <div className="flex gap-1 items-center">
          <IconBase icon="profile-outline" size={16} color={Colors.gray[700]} />
          <span className="font-medium text-left">{item?.buyer_info?.name}</span>
          <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
          <span className="flex-none">{item?.buyer_info?.phone_number ? item?.buyer_info?.phone_number : t('no_information')}</span>
        </div>
      )
    }
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <div className="flex gap-1 items-center">
          <IconBase icon="profile-outline" size={16} color={Colors.gray[700]} />
          <span className="font-medium text-left">{item?.buyer_for_info?.name}</span>
          <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
          <span className="flex-none">{item?.buyer_for_info?.phone_number ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
        </div>
      )
    }
    return <></>
  }

  const renderAddress = (item) => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <div className="flex flex-col gap-0.5 text-lmd">
          <div className="flex gap-1 items-center text-gray-500">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="text-gray-500 text-start line-clamp-1">{item?.pos_info?.name} - {item?.pos_info?.phone_number}</span>
          </div>
          <div className="flex justify-start text-start text-gray-500 gap-1">
            <div className="w-4 flex-none"></div>
            <span className="line-clamp-1">{`${item?.pos_info?.address} ${item?.pos_info?.ward} ${item?.pos_info?.district} ${item?.pos_info?.province}`}</span>
          </div>
        </div>
      )
    }
    if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <div className="flex flex-col gap-0.5 text-lmd">
          <div className="flex gap-1 items-center text-gray-500 text-lmd">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="text-left text line-clamp-1">{item?.shipping_address?.address_infor?.address}</span>
          </div>
          <div className="flex justify-start text-start text-gray-500 gap-1">
            <div className="w-4 flex-none"></div>
            <span className="line-clamp-1">{`${item?.shipping_address?.address_infor?.ward} ${item?.shipping_address?.address_infor?.district} ${item?.shipping_address?.address_infor?.province}`}</span>
          </div>
        </div>
      )
    }
    return <></>
  }
  return (
    <div className='flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-gray-[900] font-medium'>{t('refuse_to_accept_many_orders')}</span>
          <button onClick={() => {
            onCloseModal(false)
          }}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>

      <div className="w-full flex flex-row text-lmd">
        <div className="flex w-[540px] flex-col border-r-[1px] h-[496px] overflow-y-auto">
          <span className="font-medium text-llg bg-gray-50 pl-4 py-2">{t("selected_order")} ({dataSelect?.length})</span>
          {dataSelect?.map((item, index) => (
            <div key={index} className="flex flex-col py-1.5 px-3 border-b border-gray-100 gap-1">
              <div className="flex flex-row items-center w-full space-y-1 ">
                <div className="w-full font-medium text-gray-900 text-llg">
                  <span>#{item.code}</span>
                </div>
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
              <div className="flex flex-row items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  {renderBuyerInfo(item)}
                  {renderAddress(item)}
                </div>
                <div className="flex-none text-end ">
                  <span className="text-[18px] leading-[24px] font-medium text-gray-900">{currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}</span>
                </div>
              </div>
              <div className="flex flex-row justify-between w-full text-lmd text-gray-700">
                <div className="flex w-full items-center gap-6">
                  <DropdownUserCreated item={item} />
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
                  <button className="flex flex-row space-x-1 items-center">
                    <span> {item?.sale_order_item_total} </span>
                    <IconBase icon="product-outline" size={16} color={"currentColor"} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full flex-[2] flex flex-col">
          <span className="font-medium text-llg bg-gray-50 pl-4 py-2">{t("reasion_refuse")}</span>
          <div className="px-4 pt-2.5">
            <RadioGroup
              primary vertical
              data={denyPurpose}
              value={reasonType}
              onChange={(value) => setReasonType(value)}
            />
            {reasonTypeError && <span className="text-red-400 text-xs">{reasonTypeError}</span>}

            <div className="w-full flex flex-col pt-5 space-y-1">
              <span className="font-medium text-lmd">{t("refuse_description")}</span>
              <textarea
                className='border h-[120px] px-3 py-2.5 resize-none outline-none'
                placeholder={t("enter_description_many_deny") || ""}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase label={t('cancel') || ''} size='xs'
          onClick={() => {
            onCloseModal(false)
          }}
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('deny') || ''}
          iconLeft="close-outline"
          onClick={() => {
            handleEvictionOrder()
          }}
        />
      </div>
    </div>
  )
})
