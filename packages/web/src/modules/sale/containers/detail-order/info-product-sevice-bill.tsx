import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ExportWarehouseModel } from "core-model";
import { WarehouseAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, Loading } from "web-components";

interface IProps {
  orderId?: Number;
}
export const InfoProductSeviceBill = observer(({ orderId }: IProps) => {
  const [t, i18n, ready] = useTranslation("sale-order-detail");
  const [data, setData] = useState<ExportWarehouseModel[]>([])
  const [isFetching, setFetching] = useState<boolean>(false);
  const getData = async (orderId) => {
    let params = {
      order_id: orderId,
    }
    await setFetching(true)
    await WarehouseAPI.getInventoryExportLists(params).then(res => {
      if (res.Status) {
        setData(res?.Data?.data)
      }
    }).catch(err => {
      console.log("err", err);
    }).finally(() => {
      setFetching(false)
    })
  }

  useEffect(() => {
    if (orderId) {
      getData(orderId);
    }
  }, [orderId])
  return <div className="w-full mt-3 border rounded-sm border-gray-100">
    <div className="px-3 h-[44px] flex flex-row items-center justify-between text-gray-900">
      <div className="flex flex-row space-x-2">
        <IconBase icon="product-outline" size={20} />
        <span className="text-llg font-medium">{t("info_product_device_export")}</span>
      </div>
      <button className="text-blue-400">{t("add_bill_export")}</button>
    </div>

    <div className="h-10 font-medium flex flex-row items-center w-full bg-gray-50">
      <span className="px-3 w-2/12">{t("export_at")}</span>
      <span className="px-3 w-2/12">{t("bill_export")}</span>
      <span className="px-3 w-2/12">{t("warehouse_export")}</span>
      <span className="px-3 w-2/12">{t("package")}</span>
      <span className="px-3 w-2/12">{t("dvvc")}</span>
      <span className="px-3 w-2/12">{t("code_order")}</span>
      <span className="px-3 w-2/12 text-end">{t("shipping_fee")}</span>
      <span className="px-3 w-2/12 text-end">{t("status")}</span>
    </div>


    {(!isFetching && data?.length === 0) && <div className="w-full h-[100px] flex items-center justify-center">
      <span>{t("not_data")}</span>
    </div>}
    {(!isFetching && data?.length > 0) && data?.map(item => {
      return <Item item={item} />
    })}
    {isFetching && <div className="w-full h-[100px] flex items-center justify-center">
      <Loading />
    </div>}
  </div>
})
interface ItemIProp {
  item: ExportWarehouseModel
}
const Item = observer(({ item }: ItemIProp) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })

  return <div className="h-10 flex flex-row items-center w-full">
    <span className="px-3 w-2/12">{moment(item?.export_at).format("DD/MM/YYYY")}</span>
    <span className="px-3 w-2/12">#{item?.code}</span>
    <span className="px-3 w-2/12">{item?.warehouse?.name}</span>
    <span className="px-3 w-2/12">{item?.packing_list_info?.length > 0 ? item?.packing_list_info?.[0]?.code : t('no_information')}</span>
    <span className="px-3 w-2/12">{item?.ship_by_vendor_info?.name ? item?.ship_by_vendor_info?.name : t('no_information')}</span>
    <span className="px-3 w-2/12">{item?.order_info ? item?.order_info?.[0].code : t('no_information')}</span>
    <span className="px-3 w-2/12 text-end">{currencyFormat(Number(item?.shipping_fee))} {CURRENCY_MONEY.VND}</span>
    <span className="px-3 w-2/12 text-end">{item?.status_title}</span>
  </div>
})
