import classNames from "classnames";
import { REASON_EXPORT_TYPE } from "core-model";
import { useSaleOrdersContext } from "core-modules";
import { WarehouseAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { CollapseExtend, IconBase, Loading } from "web-components";

interface IProps {
  item: any;
  warehouse_action: number[]
  order_id?: number
}

export const ItemWorkWarehouseHandling = observer(({ item, warehouse_action, order_id }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const [data, setData] = useState<any>([])
  const [isFetching, setFetching] = useState(false)
  const { isShowContent, handleToggleStateContent, itemView } = useSaleOrdersContext()
  const getDataWarehouse = async () => {
    await setFetching(true)
    let params = {
      order_id: order_id
    }
    try {
      if (warehouse_action?.includes(1) && item?.id === 1) {
        const resApi = await WarehouseAPI.getInventorCheckingLists(params)
        if (resApi) {
          setData(resApi.Data.data)
          await setFetching(false)
          return;
        }
      }
      if (warehouse_action?.includes(2) && item?.id === 2) {
        const resApi = await WarehouseAPI.getPackingLists(params)
        if (resApi) {
          setData(resApi.Data.data)
          await setFetching(false)
          return;
        }
      }
      if (warehouse_action?.includes(3) && item?.id === 3) {
        let param = { order_id: order_id, reason_type: REASON_EXPORT_TYPE.REASON_TYPE_PACKING }
        const resApi = await WarehouseAPI.getInventoryExportLists(param)
        if (resApi) {
          setData(resApi.Data.data)
          await setFetching(false)
          return;
        }
      }
      setData([])
    } catch (err) {

    }
    await setFetching(false)
  }

  useMemo(async () => {
    if (order_id) {
      await getDataWarehouse()
    }
  }, [order_id])
  return (
    <div className="text-lmd">
      <div className={classNames("flex items-center justify-between px-3 py-0.5", {
        "border-y border-gray-100": isShowContent(item?.key),
        "border-t border-gray-100": !isShowContent(item?.key)
      })}>
        <div className="flex items-center gap-2">
        <IconBase icon={`${warehouse_action?.some(el => el == item?.id) ? 'checkbox-outline' : 'square'}`} size={13} color="currentColor" />
          <span className="text-md">{item?.label}</span>
        </div>
        <div className="flex items-center gap-2">
          {/* <span className="text-blue-400">TaskID: #101</span> */}
          <button
            onClick={() => handleToggleStateContent(item?.key)}
            className="h-7 w-7 text-gray-500 flex items-center justify-center rounded-full hover:bg-gray-100 hover:text-green-400">
            {isShowContent(item?.key) && <IconBase icon="arrowdown" size={16} color={"currentColor"} />}
            {!isShowContent(item?.key) && <IconBase icon="arrowright" size={16} color={"currentColor"} />}
          </button>
        </div>
      </div>
      <CollapseExtend isOpen={isShowContent(item?.key)}>
        <div className="flex flex-col gap-2 p-3">
          {(!isFetching && data?.length > 0) && data?.slice(0, 3)?.map(it => {
            return (
              <div key={it?.id} className="flex items-center justify-between">
                <div className="w-[45%] flex-none">{it?.code}</div>
                <div className="w-[25%] flex-none">{t('date_create')}: {moment(it?.created_at).format("DD/MM/YYYY")}</div>
                <div className="w-[30%] flex-none text-end">{it?.status_title}</div>
              </div>
            )
          })}
          {(!isFetching && data?.length === 0) &&
            <div className="w-full h-12 flex items-center justify-center text-gray-500">
              {t('not_required')}
            </div>
          }
          {isFetching && <div className="w-full h-12 flex items-center justify-center">
            <Loading />
          </div>}
        </div>
      </CollapseExtend>
    </div>
  )
})
