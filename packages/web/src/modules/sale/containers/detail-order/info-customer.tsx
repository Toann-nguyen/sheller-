import { Dropdown } from "antd"
import { BUYER_FOR, ORDER_TYPE } from "core-model"
import { useProcessingDetailOrderV3Context } from "core-modules"
import { VIEW_ORDER_TYPE } from "core-server"
import { observer } from "mobx-react"
import { useRef } from "react"
import { useTranslation } from "react-i18next"
import { IconBase } from "web-components"
import { SelectAddressModal } from "./select-address-modal/select-address-modal"

export const InfoCustomer = observer(() => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const { data, loading, viewType: type } = useProcessingDetailOrderV3Context();
  const addressRef = useRef<any>();

  const viewType  = VIEW_ORDER_TYPE.PROCESSING_ORDER

  const renderBuyerInfo = () => {
    if (data?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <>
          <div className="flex items-center gap-1">
            <span className="text-llg font-medium">{data?.buyer_for_info?.name}</span>
            <div className="flex-none w-[1px] h-5 bg-gray-200 mx-1">{""}</div>
            <span>{data?.buyer_for_info?.phone_number ? data?.buyer_for_info?.phone_number : t('no_information')}</span>
          </div>
          {viewType === VIEW_ORDER_TYPE.PROCESSING_ORDER && (
            <>
              {data?.buyer_for_info?.address ? <span>{`${data?.buyer_for_info?.address}`}</span> : <span>{t('no_information')}</span>}
              {data?.buyer_for_info?.address_info?.province && (
                <span>{`${data?.buyer_for_info?.address_info?.ward}, ${data?.buyer_for_info?.address_info?.district}, ${data?.buyer_for_info?.address_info?.province}`}</span>
              )}
            </>
          )}
        </>
      )
    }
    if (data?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <>
          <div className="flex items-center gap-1">
            <span className="text-llg font-medium">{data?.buyer_info?.name}</span>
            <div className="flex-none w-[1px] h-5 bg-gray-200 mx-1">{""}</div>
            <span>{data?.buyer_info?.phone_number ? data?.buyer_info?.phone_number : t('no_information')}</span>
          </div>
          {viewType === VIEW_ORDER_TYPE.PROCESSING_ORDER && (
            <>
              {data?.buyer_info?.address ? <span>{`${data?.buyer_info?.address}`}</span> : <span>{t('no_information')}</span>}
              {data?.buyer_info?.ward && data?.buyer_info?.district && data?.buyer_info?.province && (
                <span>{`${data?.buyer_info?.ward}, ${data?.buyer_info?.district}, ${data?.buyer_info?.province}`}</span>
              )}
            </>
          )}
        </>
      )
    }
    return <></>
  }

  const renderBuyerGiveInfo = () => {
    if (data?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <>
          <div className="flex items-center gap-1">
            <span className="text-llg font-medium">{data?.buyer_for_info?.name}</span>
            <div className="flex-none w-[1px] h-5 bg-gray-200 mx-1">{""}</div>
            <span>{data?.buyer_for_info?.phone_number ? data?.buyer_for_info?.phone_number : t('no_information')}</span>
          </div>
          {data?.buyer_for_info?.address_info?.address ? <span>{`${data?.buyer_for_info?.address_info?.address}`}</span> : <span>{t('no_information')}</span>}
          {data?.buyer_for_info?.address_info?.ward && data?.buyer_for_info?.address_info?.district && data?.buyer_for_info?.address_info?.province && (
            <span>{`${data?.buyer_for_info?.address_info?.ward}, ${data?.buyer_for_info?.address_info?.district}, ${data?.buyer_for_info?.address_info?.province}`}</span>
          )}
        </>
      )
    }
    if (data?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <>
          <div className="flex items-center gap-1">
            <span className="text-llg font-medium">{data?.buyer_for_info?.address_info?.name}</span>
            <div className="flex-none w-[1px] h-5 bg-gray-200 mx-1">{""}</div>
            <span>{data?.buyer_for_info?.address_info?.phone_number ? data?.buyer_for_info?.address_info?.phone_number : t('no_information')}</span>
          </div>
          {data?.buyer_for_info?.address_info?.address ? <span>{`${data?.buyer_for_info?.address_info?.address}`}</span> : <span>{t('no_information')}</span>}
          {data?.buyer_for_info?.address_info?.ward && data?.buyer_for_info?.address_info?.district && data?.buyer_for_info?.address_info?.province && (
            <span>{`${data?.buyer_for_info?.address_info?.ward}, ${data?.buyer_for_info?.address_info?.district}, ${data?.buyer_for_info?.address_info?.province}`}</span>
          )}
        </>
      )
    }
    return <></>
  }

  const renderReceiverInfo = () => {
    if (data?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <>
          {viewType === VIEW_ORDER_TYPE.PROCESSING_ORDER &&
            <div className="flex items-center gap-1">
              <span className="text-llg font-medium">{data?.buyer_for_info?.name}</span>
              <div className="flex-none w-[1px] h-5 bg-gray-200 mx-1">{""}</div>
              <span>{data?.buyer_for_info?.phone_number ? data?.buyer_for_info?.phone_number : t('no_information')}</span>
            </div>
          }

          <span>{t("pick_up_in_store")}: <span className="text-gray-700 font-medium">{data?.pos_info?.name}</span> - {data?.pos_info?.phone_number}</span>
          <span></span>
          <span>{`${data?.pos_info?.address}, ${data?.pos_info?.ward}, ${data?.pos_info?.district}, ${data?.pos_info?.province}`}</span>
        </>
      )
    }
    return (
      <>
        {viewType === VIEW_ORDER_TYPE.PROCESSING_ORDER &&
          <div className="flex items-center gap-1">
            <span className="text-llg font-medium">{data?.shipping_address?.address_infor?.name}</span>
            <div className="flex-none w-[1px] h-5 bg-gray-200 mx-1">{""}</div>
            <span>{data?.shipping_address?.address_infor?.phone_number ? data?.shipping_address?.address_infor?.phone_number : t('no_information')}</span>
          </div>
        }
        {data?.buyer_for_info?.address_info?.address ?
          <>
            <span>{data?.shipping_address?.address_infor?.address}</span>
            <span>{`${data?.shipping_address?.address_infor?.ward}, ${data?.shipping_address?.address_infor?.district}, ${data?.shipping_address?.address_infor?.province}`}</span>
          </> : <span>{t('no_information')}</span>}
      </>
    )
  }


  const renderSort = () => {
    return <div className=" gap-y-3 w-[222px] py-3 bg-white rounded shadow-lg flex flex-col border">
      <button className=" w-full flex flex-row px-3 items-center justify-between space-x-1.5">
        <span>{t("point_accum")}</span>
        <span>{0}</span>
      </button>
      <button className=" w-full flex flex-row px-3 items-center justify-between space-x-1.5">
        <span>{t("value_change")}</span>
        <span>{0}</span>
      </button>
      <button className=" w-full flex flex-row px-3 items-center justify-between space-x-1.5">
        <span>{t("type_tag")}</span>
        <span>{t("member")}</span>
      </button>
      <button className=" w-full flex flex-row px-3 items-center justify-between space-x-1.5">
        <span>{t("date_have")}</span>
        <span>{"01/11/2023"}</span>
      </button>
    </div>
  }

  return <div className="border rounded-sm w-full mt-3 border-gray-100">

    <div className="p-3 text-lmd text-gray-700">

      <div className="flex flex-col gap-1 pb-3 border-b-[2px] border-dashed border-gray-100">
        <div className="flex items-center justify-between text-lmd text-gray-700 mb-0.5">
          <div className="h-[26px] flex flex-row items-center space-x-2 text-gray-900">
            <IconBase icon="profile-outline" size={20} color="currentColor" />
            <span className="text-llg font-medium">{t("customer_information")}</span>
          </div>
          <Dropdown
            placement='bottomRight'
            trigger={["hover"]} dropdownRender={()=>renderSort()}>
            <button className="h-[26px] w-[222px] px-3 mx-3 flex flex-row items-center justify-between bg-gray-50">
              <div className="flex items-center gap-1">
                <span className="">{t("point_accum")}</span>
                <IconBase icon="arrowdown" size={14} color="currentColor" />
              </div>
              <span>0</span>
            </button>
          </Dropdown>
        </div>
        {renderBuyerInfo()}
      </div>
      {viewType === VIEW_ORDER_TYPE.PROCESSING_ORDER &&
        <div className="flex flex-col gap-1 py-3 border-b-[2px] border-dashed border-gray-100">
          <div className="h-[26px] flex flex-row items-center space-x-2 text-gray-900 mb-0.5">
            <IconBase icon="profile-outline" size={20} color="currentColor" />
            <span className="text-llg font-medium">{t('buy_for')}</span>
            <span className="text-blue-600 font-normal text-lmd px-2 py-0.5 bg-blue-50 rounded-full">
              {data?.buyer_for_info?.type === BUYER_FOR.ME && t('me')}
              {data?.buyer_for_info?.type === BUYER_FOR.OTHER && t('other')}
              {data?.buyer_for_info?.type === BUYER_FOR.BUSINESS && t('business')}
              {data?.type?.includes(ORDER_TYPE.TYPE_POS) && t('self')}
            </span>
          </div>
          {renderBuyerGiveInfo()}
        </div>
      }
      <div className="flex flex-col gap-1 pt-3 ">
        <div className="h-[26px] flex flex-row items-center space-x-2 text-gray-900 mb-0.5">
          <IconBase icon="location-outline" size={20} color="currentColor" />
          <span className="text-llg font-medium">
            {viewType === VIEW_ORDER_TYPE.PROCESSING_ORDER ? t('recipient_information') : t('receiving_address_information')}

          </span>
        </div>
        {renderReceiverInfo()}
      </div>
    </div>
    <SelectAddressModal ref={addressRef} />
  </div>
})
