import { BUYER_FOR, ORDER_TYPE } from "core-model"
import { IOrderDetailV3 } from "core-server"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"


interface IProps {
  data?: IOrderDetailV3;
}
export const OrderInformationLeftContent = ({ data }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })

  const renderBuyerInfo = () => {
    if (data?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <>
          <div className="flex items-center gap-1">
            <span className="text-llg font-medium">{data?.buyer_for_info?.name}</span>
            <div className="flex-none w-[1px] h-5 bg-gray-200 mx-1">{""}</div>
            <span>{data?.buyer_for_info?.phone_number ? data?.buyer_for_info?.phone_number : t('no_information')}</span>
          </div>
          {data?.buyer_for_info?.address ? <span>{`${data?.buyer_for_info?.address}`}</span> : <span>{t('no_information')}</span>}
          {data?.buyer_for_info?.address_info?.province && (
            <span>{`${data?.buyer_for_info?.address_info?.ward}, ${data?.buyer_for_info?.address_info?.district}, ${data?.buyer_for_info?.address_info?.province}`}</span>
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
          {data?.buyer_info?.address ? <span>{`${data?.buyer_info?.address}`}</span> : <span>{t('no_information')}</span>}
          {data?.buyer_info?.ward && data?.buyer_info?.district && data?.buyer_info?.province && (
            <span>{`${data?.buyer_info?.ward}, ${data?.buyer_info?.district}, ${data?.buyer_info?.province}`}</span>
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
          <div className="flex items-center gap-1">
            <span className="text-llg font-medium">{data?.buyer_for_info?.name}</span>
            <div className="flex-none w-[1px] h-5 bg-gray-200 mx-1">{""}</div>
            <span>{data?.buyer_for_info?.phone_number ? data?.buyer_for_info?.phone_number : t('no_information')}</span>
          </div>

          <span>{t("pick_up_in_store")}: <span className="text-gray-700 font-medium">{data?.pos_info?.name}</span> - {data?.pos_info?.phone_number}</span>
          <span></span>
          <span>{`${data?.pos_info?.address}, ${data?.pos_info?.ward}, ${data?.pos_info?.district}, ${data?.pos_info?.province}`}</span>
        </>
      )
    }
    if (data?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      <>
        <div className="flex items-center gap-1">
          <span className="text-llg font-medium">{data?.shipping_address?.address_infor?.name || t('no_information')}</span>
          <div className="flex-none w-[1px] h-5 bg-gray-200 mx-1">{""}</div>
          <span>{data?.shipping_address?.address_infor?.phone_number ? data?.shipping_address?.address_infor?.phone_number : t('no_information')}</span>
        </div>
        {data?.buyer_for_info?.address_info?.address ?
          <>
            <span>{data?.shipping_address?.address_infor?.address || t('no_information')}</span>
            <span>{`${data?.shipping_address?.address_infor?.ward}, ${data?.shipping_address?.address_infor?.district}, ${data?.shipping_address?.address_infor?.province}`}</span>
          </> : <span>{t('no_information')}</span>}
      </>
    }
    return <>
      <div className="flex items-center gap-1">
        <span className="text-llg font-medium">{data?.shipping_address?.address_infor?.name || t('no_information')}</span>
        <div className="flex-none w-[1px] h-5 bg-gray-200 mx-1">{""}</div>
        <span>{data?.shipping_address?.address_infor?.phone_number ? data?.shipping_address?.address_infor?.phone_number : t('no_information')}</span>
      </div>

      <span>{data?.shipping_address?.address_infor?.address || t('no_information')}</span>
      <span>{data?.shipping_address?.address_infor?.ward ? `${data?.shipping_address?.address_infor?.ward}, ${data?.shipping_address?.address_infor?.district}, ${data?.shipping_address?.address_infor?.province}` : t('no_information')}</span>

    </>
  }

  return (
    <div className="min-w-[350px] w-full">
      <div className="pb-2.5 flex flex-col gap-1 text-lmd border-b-[2px] border-dashed border-gray-100">
        <div className=" flex items-center gap-1.5 text-gray-900 font-medium text-llg mb-1">
          <IconBase icon="profile-outline" size={20} color={Colors.gray[900]} />
          <span>{t('customer_information')}</span>
        </div>
        {renderBuyerInfo()}
      </div>
      <div className="py-2.5 flex flex-col gap-1 text-lmd border-b-[2px] border-dashed border-gray-100">
        <div className=" flex items-center gap-1.5 text-gray-900 font-medium text-llg mb-1">
          <IconBase icon="profile-outline" size={20} color={Colors.gray[900]} />
          <span>{t('buy_for')}</span>
          <span className="text-blue-600 font-normal text-lmd px-2 py-0.5 bg-blue-50 rounded-full">
            {data?.buyer_for_info?.type === BUYER_FOR.ME && t('me')}
            {data?.buyer_for_info?.type === BUYER_FOR.OTHER && t('other')}
            {data?.buyer_for_info?.type === BUYER_FOR.BUSINESS && t('business')}
            {data?.type?.includes(ORDER_TYPE.TYPE_POS) && t('self')}
          </span>
        </div>
        {renderBuyerGiveInfo()}
      </div>
      <div className="py-2.5 flex flex-col gap-1 text-lmd">
        <div className=" flex items-center gap-1.5 text-gray-900 font-medium text-llg mb-1">
          <IconBase icon="location-outline" size={20} color={Colors.gray[900]} />
          <span>{t('recipient_information')}</span>
        </div>
        {renderReceiverInfo()}
      </div>
    </div>
  )
}
