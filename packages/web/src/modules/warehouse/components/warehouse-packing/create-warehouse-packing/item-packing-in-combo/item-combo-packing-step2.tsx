
import { ComBoPackingSelected } from "core-server"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ItemProductStep2 } from "./item-product-step2"

interface IProps {
  item: ComBoPackingSelected
}

export const ItemComboPackingStep2 = observer(({ item }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });

  return <div className="flex flex-col w-full border-b py-2">
    {item.type_temp === "other" ?
      <div className=" w-full justify-center bg-gray-50 flex flex-col px-4 space-y-1 py-2 h-[50px]">
        <span className="text-lmd font-medium text-black">{t("other")}</span>
      </div>
      :
      <div className=" w-full justify-center bg-gray-50 flex flex-col px-4 space-y-1 py-2 h-[50px]">
        <div className="flex flex-col">
          <span className="text-lmd font-medium text-black">{item.code}</span>
          <span className="text-xs text-gray-700">{item.created_at}</span>
        </div>
      </div>
    }
    <div>
      {item.products?.map((obj, i) => {
        return <ItemProductStep2 obj={obj} key={i} />
      })}
    </div >
  </div >
})
