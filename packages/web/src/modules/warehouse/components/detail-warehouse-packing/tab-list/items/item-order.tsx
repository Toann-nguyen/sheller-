import classNames from "classnames"
import { currencyFormat } from "core-common"
import { useDetailPackingWarehousesContext } from "core-modules"
import { PackingPackageModel, PackingStatus } from "core-server"
import { observer } from "mobx-react"
import { useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { CollapseExtend } from "web-components"
import { ItemProductStep4 } from "../../../warehouse-packing/create-warehouse-packing/item-packing-in-create/item-step/item-product-step-4"

interface IProps {
  item: PackingPackageModel
}

export const ItemOrder = observer(({ item }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const { detail } = useDetailPackingWarehousesContext()
  const [isOpen, setOpen] = useState<boolean>(false);
  let orderDetail = detail.order_selected.find(x => x.id == item.order_id)
  const dataPackingStatus = [
    {
      key: PackingStatus.STATUS_NEW,
      label: t("no_packing")
    },
    {
      key: PackingStatus.STATUS_IN_PROGRESS,
      label: t("in_packing")
    },
    {
      key: PackingStatus.STATUS_COMPLETED,
      label: t("packed")
    },
    {
      key: PackingStatus.STATUS_CANCELED,
      label: t("reject_package")
    },
  ]
  return <div className="w-full">
    <button className="flex flex-row w-full border-b items-center"
      onClick={() => { setOpen(!isOpen) }}
    >
      <div className="flex flex-row items-center  space-x-2 w-3/12">
        <Barcode value={item.code!} displayValue={false} width={0.5} height={37} />
        <div className="flex flex-col items-start">
          <span className="text-lmd font-medium text-black">{item.code}</span>
          <span className="text-xs text-gray-700">{t("order")}: {orderDetail?.code}</span>
        </div>
      </div>
      <div className="w-3/12">

      </div>
      <div className="flex flex-row items-center space-x-8">
        <div className="flex flex-col items-center">
          <span className="text-gray-500 text-xs">{t("long")} (mm)</span>
          <span>{item.config?.long || 0}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-gray-500 text-xs">{t("width")} (mm)</span>
          <span>{item.config?.width || 0}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-gray-500 text-xs">{t("height")} (mm)</span>
          <span>{item.config?.height || 0}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-gray-500 text-xs">{t("weight")} (g)</span>
          <span>{currencyFormat(item.config?.weight) || 0}</span>
        </div>
      </div>
      <div className="w-2/12" >
        <button className={classNames("rounded-full py-1 px-3 ",
          { "bg-gray-100 text-black": item.packing_status === PackingStatus.STATUS_NEW },
          { "bg-red-50 text-orange-400": item.packing_status === PackingStatus.STATUS_IN_PROGRESS },
          { "bg-green-50 text-green-500": item.packing_status === PackingStatus.STATUS_COMPLETED },
          { "bg-red-400 text-white": item.packing_status === PackingStatus.STATUS_CANCELED },
        )}>
          <span>{dataPackingStatus.find(x => x.key === item.packing_status)?.label}</span>
        </button>
      </div>
      <div className="w-1/12">

      </div>
    </button>
    <CollapseExtend isOpen={isOpen}>
      {item.products?.map((obj, i) =>
        <ItemProductStep4 obj={obj} key={i} />
      )}
    </CollapseExtend>
  </div >
})