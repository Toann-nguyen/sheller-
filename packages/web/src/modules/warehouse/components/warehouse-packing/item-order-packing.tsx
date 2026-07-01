import classNames from "classnames"
import { useCreatePackingWarehousesContext } from "core-modules"
import { PackingOrderExtends } from "core-server"
import { runInAction } from "mobx"
import { observer } from "mobx-react"
import moment from "moment"
import { useReducer } from "react"
import { useTranslation } from "react-i18next"
import { CheckBox } from "web-components"

interface IProps {
  item: PackingOrderExtends;
  disabled?: boolean;
}

export const ItemOrderPacking = observer(({ item, disabled }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const { data } = useCreatePackingWarehousesContext()
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  const handleChange = () => {
    runInAction(() => {
      if (data.order_selected.find(x => x.id === item.id)) {
        data.order_selected = data.order_selected.filter(x => x.id !== item.id);
        forceUpdate();
      } else {
        item.sales_order_items?.map((obj) => {
          obj.qty_packing = obj.quantity ? obj.quantity?.map((temp) => {
            return {
              qty: temp.qty_ordered,
              counting_unit_id: temp.counting_unit_id,
              counting_unit_name: temp.counting_unit_name
            }
          }) : [];

          obj.qty_packed = obj.quantity ? obj.quantity.map((temp) => {
            return {
              qty: 0,
              counting_unit_id: temp.counting_unit_id,
              counting_unit_name: temp.counting_unit_name
            }
          }) : [];
          obj.qty_in_pack = obj.quantity ? obj.quantity.map((temp) => {
            return {
              qty: 0,
              counting_unit_id: temp.counting_unit_id,
              counting_unit_name: temp.counting_unit_name
            }
          }) : [];
        })
        console.log("item sales_order_items:", item.sales_order_items);

        data.order_selected = [...data.order_selected, item]
      }
    })
  }
  return <div className={classNames("w-full h-12")}>
    <div className="w-full h-full flex flex-row space-x-2.5 px-3 py-2 border-b-[1px]">
      <CheckBox primary onChange={handleChange}
        disabled={disabled}
        checked={data.order_selected.find(x => x.id === item.id) != null} />
      <div className="flex flex-col justify-center space-y-1">
        <span className="text-lmd font-medium text-black">#{item.code}</span>
        <span className="text-lxs">{t("created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
      </div>
    </div>
  </div >
})
