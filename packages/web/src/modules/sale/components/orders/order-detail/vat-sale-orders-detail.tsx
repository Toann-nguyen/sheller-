import { IVatInfor, IVatStatus, OrderAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, Loading } from "web-components";

interface IProps {
  orderId?: number | string;
}

export const VatSaleOrdersDetail = observer(({ orderId }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const [dataVat, setDataVat] = useState<IVatInfor[]>([])
  const [isFetching, setFetching] = useState(false)

  useMemo(async () => {
    await setFetching(true)
    try {
      if (orderId) {
        const resApi = await OrderAPI.getVatByOrder(orderId)
        if (resApi.Status) {
          setDataVat(resApi?.Data?.data)
        }
      }
    } catch (error) {
      console.log(error)
    } finally {
      await setFetching(false)
    }
  }, [orderId])

  const renderVatStatus = (status) => {
    switch (status) {
      case IVatStatus.DRAFT:
        return (
          <div className="text-orange-300">({t('draft')})</div>
        )
      case IVatStatus.EXPORTED:
        return (
          <div className="text-green-600">({t('exported')})</div>
        )
      case IVatStatus.NEW:
        return (
          <div className="text-red-300">({t('not_yet_released')})</div>
        )
      default:
        return (
          <div></div>)
    }
  }
  return (
    <>
      <div className="w-full flex items-center justify-between gap-1.5 pt-3 text-llg font-medium">
        <div className="flex-none flex items-center gap-1.5">
          <IconBase icon="vat-outline" size={20} color={Colors.gray[900]} />
          <span className=" text-gray-900">{t('invoice_issued')}</span>
          {renderVatStatus(dataVat?.[0]?.tax_sold?.status)}
        </div>
        {!isFetching && dataVat?.length > 0 && <div className="flex items-center gap-2">
          <IconBase icon="done-outline" size={16} color={Colors.gray[700]} />
          <span className="text-lmd text-gray-700">{t('request_an_invoice')}</span>
        </div>}
      </div>
      {
        isFetching &&
        <div className="h-[100px] flex items-center justify-center text-gray-500">
          <Loading />
        </div>
      }
      {
        !isFetching && dataVat?.length > 0 &&
        <div className="py-2.5 px-3 my-2.5 bg-gray-50 flex items-center justify-between text-lmd">
          <div className="flex flex-col gap-1">
            <span className=" text-gray-700 font-medium text-llg">{`(${dataVat?.[0]?.tax_sold?.code}) `} {dataVat?.[0]?.tax_sold?.company_name ? dataVat?.[0]?.tax_sold?.company_name : t('no_information')}</span>
            {dataVat?.[0]?.tax_sold?.address ? <>
              <span className="text-gray-500 line-clamp-1">{`${dataVat?.[0]?.tax_sold?.address}`}</span>
              <span className="text-gray-500 line-clamp-1">{`${dataVat?.[0]?.tax_sold?.ward}, ${dataVat?.[0]?.tax_sold?.district}, ${dataVat?.[0]?.tax_sold?.province}`}</span>
            </> : t('no_information')}
          </div>
        </div>

      }
      {
        !isFetching && dataVat?.length === 0 &&
        <div className="h-[100px] flex items-center justify-center text-gray-500">
          <span>{t('orders_without_vat_invoice')}</span>
        </div>
      }
    </>
  )
})
