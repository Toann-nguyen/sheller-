import { useCreatePackingWarehousesContext } from "core-modules"
import { PackingPackageModel } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { ItemProductCheck } from "./item-step/item-product-check"

interface IProps {
  item: PackingPackageModel
}

export const ItemOrderInPackingStep3 = observer(({ item }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const { data } = useCreatePackingWarehousesContext()
  let orderDetail = data.order_selected.find(x => x.id == item.order_id);

  return <>
    {item.products?.length > 0 && <div onClick={() => window.eventEmiter.emit("hide_menu")} className="flex flex-col w-full border-b">
      <div className="flex flex-row items-center bg-gray-50 border-b px-3">
        <div className="w-4/12 flex flex-row items-center ">
          <Barcode value={item.code!} displayValue={false} width={0.5} height={28} />
          <span className="text-lmd font-medium text-black">{item.code}</span>
        </div>
        <div className="w-3/12 flex flex-col">
          <span className="font-medium text-black">{t("order")}: {orderDetail?.code}</span>
          <span className="text-xs text-gray-700">{t("created_at")}: {moment(orderDetail?.created_at).format("DD/MM/YYYY")}</span>
        </div>
      </div>
      <div>
        {item.products?.map((obj, i) =>
          <ItemProductCheck obj={obj} key={Math.random()} />
        )}
      </div>
    </div>}
  </>

})