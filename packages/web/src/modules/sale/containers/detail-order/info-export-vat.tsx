import { useProcessingDetailOrderV3Context } from "core-modules";
import { IVatInfor, IVatStatus, OrderAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, Loading } from "web-components";
import { SelectAddressTaxModal } from "./select-address-tax-modal/select-address-tax-modal";

export const InfoExportVAT = observer(() => {
  const [t, i18n, ready] = useTranslation("order", { keyPrefix: "order_detail" });
  const { data, loading } = useProcessingDetailOrderV3Context();
  const taxModalRef = useRef<any>()
  const [dataVat, setDataVat] = useState<IVatInfor[]>([])
  const [isFetching, setFetching] = useState(false)


  useMemo(async () => {
    await setFetching(true)
    try {
      if (data?.id) {
        const resApi = await OrderAPI.getVatByOrder(data?.id)
        if (resApi.Status) {
          setDataVat(resApi?.Data?.data)
        }
      }
    } catch (error) {
      console.log(error)
    } finally {
      await setFetching(false)
    }
  }, [data?.id])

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

  console.log("DATA VATTT", dataVat)
  return <div className="w-full border mt-3 rounded-sm border-gray-100">
    <div className="h-[44px] px-3 w-full flex flex-row justify-between">
      <div className="w-full flex items-center justify-between gap-3 font-medium text-llg">
        <div className="flex flex-row space-x-2 text-gray-900">
          <IconBase icon="vat-outline" size={20} color="currentColor" />
          <span className=" text-gray-900">{t('invoice_issued')}</span>
          {renderVatStatus(dataVat?.[0]?.tax_sold?.status)}
        </div>
        {/* {Boolean(data?.approval_configs?.order_need_approval) &&
                    Boolean(data?.approval_configs?.tax_address_editable) &&
                    data?.sale_approval_state !== SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_APPROVED &&
                    <button
                        onClick={() => taxModalRef.current.open()}
                        className="text-blue-400">
                        {t("change")}
                    </button>} */}
      </div>
    </div>
    {
      isFetching &&
      <div className="h-[100px] flex items-center justify-center text-gray-500">
        <Loading />
      </div>
    }
    {
      !isFetching && dataVat?.length > 0 &&
      <div className="py-2.5 px-3 mx-3 mb-3 rounded-sm bg-gray-50 flex items-center justify-between text-lmd">
        <div className="flex flex-col gap-1">
          <span className=" text-gray-700 font-medium text-llg">{`(${dataVat?.[0]?.tax_sold?.code}) `}{dataVat?.[0]?.tax_sold?.company_name ? dataVat?.[0]?.tax_sold?.company_name : t('no_information')}</span>
          <span className="text-gray-500 line-clamp-1">{dataVat?.[0]?.tax_sold?.address ? dataVat?.[0]?.tax_sold?.address : t('no_information')}</span>
          <span className="text-gray-500 line-clamp-1">{dataVat?.[0]?.tax_sold?.address ? `${dataVat?.[0]?.tax_sold?.ward}, ${dataVat?.[0]?.tax_sold?.district}, ${dataVat?.[0]?.tax_sold?.province}` : t('no_information')}</span>
        </div>
      </div>

    }
    {
      !isFetching && dataVat?.length === 0 &&
      <div className="h-[100px] flex items-center justify-center text-gray-500">
        <span>{t('orders_without_vat_invoice')}</span>
      </div>
    }
    <SelectAddressTaxModal ref={taxModalRef} />
  </div>
})
