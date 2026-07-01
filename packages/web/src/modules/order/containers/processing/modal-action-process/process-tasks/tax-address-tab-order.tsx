import { IOrderDetailV3, IVatInfor, IVatStatus, OrderAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ListEmpty, Loading } from "web-components";

interface IProps {
  order: IOrderDetailV3;
}

export const TaxAddressTabOrder = observer(({ order }: IProps) => {
  const [t] = useTranslation("process_order", { keyPrefix: "modal_action_process" })
  const [dataVat, setDataVat] = useState<IVatInfor[]>([])
  const [isFetching, setFetching] = useState(false)


  useMemo(async () => {
    await setFetching(true)
    try {
      if (order?.id) {
        const resApi = await OrderAPI.getVatByOrder(order?.id)
        if (resApi.Status) {
          setDataVat(resApi?.Data?.data)
        }
      }
    } catch (error) {
      console.log(error)
    } finally {
      await setFetching(false)
    }
  }, [order?.id])

  const renderVatStatus = (status) => {
    switch (status) {
      case IVatStatus.DRAFT:
        return (
          <div className="text-orange-300">{t('draft')}</div>
        )
      case IVatStatus.EXPORTED:
        return (
          <div className="text-green-600">{t('exported')}</div>
        )
      case IVatStatus.NEW:
        return (
          <div className="text-red-300">{t('not_yet_released')}</div>
        )
      default:
        return (
          <div></div>)
    }
  }

  const renderNoInformation = (value) => {
    if (value) return value
    return t('no_information')
  }

  return (
    <>
      {
        isFetching &&
        <div className="h-[150px] flex items-center justify-center text-gray-500">
          <Loading />
        </div>
      }
      {(!isFetching && dataVat?.length > 0) && (
        <div className="px-3 py-2 text-lmd text-gray-700">
          <div className="mb-2">{t('export_vat')}</div>
          <div className="flex items-center justify-between px-3 py-2.5 bg-blue-100 rounded-sm">
            <div className="flex flex-col gap-2">
              <span className="font-medium">{`${renderNoInformation(dataVat?.[0]?.tax_sold?.company_name)} - ${dataVat?.[0]?.tax_sold?.code}`}</span>
              <span className="text-gray-500">{dataVat?.[0]?.tax_sold?.address ? `${dataVat?.[0]?.tax_sold?.address}, ${dataVat?.[0]?.tax_sold?.ward}, ${dataVat?.[0]?.tax_sold?.district}, ${dataVat?.[0]?.tax_sold?.province}` : t('no_information')}</span>
            </div>
            <div className="text-lxs font-medium">{renderVatStatus(dataVat?.[0]?.tax_sold?.status)}</div>
          </div>
        </div>
      )}
      {(!isFetching && dataVat?.length === 0) &&
        <ListEmpty
          icon={<IconBase icon="vat-outline" size={60} color={Colors.gray[300]} />}
          title={t('no_vat_invoice_required')}
        />}
    </>
  )
});
