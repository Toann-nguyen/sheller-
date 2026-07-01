import classNames from "classnames"
import { PackingOrderExtends } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { ImageView } from "web-components"

interface IProps {
  item: PackingOrderExtends
}

export const ItemOrderInPacking = observer(({ item }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  return <div className="flex flex-col w-full">
    <div className="w-full h-full flex flex-col px-3 space-y-1 py-2 bg-gray-50">
      <span className="text-lmd font-medium text-black">#{item.code}</span>
      <span className="text-lxs">{t("created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
    </div>
    <div>
      {item.sales_order_items?.map((obj, i) =>
        <div key={i} className={classNames("px-3 py-2 border-b", { "border-b": item.sales_order_items!.length >= 2 })}>
          <div className="flex flex-row space-x-2 w-full items-center" >
            {obj.image_ids && obj.image_ids?.length > 0 ?
              <ImageView id={obj.image_ids[0]} className="w-16 h-9" />
              :
              <div className="w-16 h-9 flex justify-center items-center">
                <img src={"/images/logo.png"} />
              </div>
            }
            <div className="flex flex-col w-4/12">
              <span className="font-medium">{obj.name}</span>
              <span className="text-xs text-gray-700">SKU: {obj.sku}</span>
            </div>
            <div className="w-2/12 flex-none">
              <Barcode format="CODE128" value={obj.sku || ""} width={0.8} height={34} fontSize={12} />
            </div>
            <div className="w-2/12 pl-10  text-left text-gray-900">
              <div className="flex space-x-2">
                <span className="w-20 text-end">{t("packing_setup")}: </span>
                <div >
                  {obj.qty_packing.map(temp => <div className="" key={Math.random()}>
                    <span> {temp.qty}</span>
                    <span> {temp.counting_unit_name}</span>
                  </div>
                  )}
                </div>

              </div>
              <div className="flex space-x-2">
                <span className="w-20 text-end">{t("packed_setup")}: </span>
                <div>
                  {obj.qty_packed!.map(temp => <div>
                    <span> {temp.qty}</span>
                    <span> {temp.counting_unit_name}</span>
                  </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  </div >
})
