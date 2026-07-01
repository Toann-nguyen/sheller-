import classNames from "classnames"
import { CountingUnitQuantityModel } from "core-model"
import { useCreatePackingWarehousesContext } from "core-modules"
import { ComBoPackingSelected, ICountingUnit, ProductComBoExtends } from "core-server"
import { observer } from "mobx-react"
import { useReducer, useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { CollapseExtend, DropdownAddUnit, IconBase, ImageView } from "web-components"
import { ItemProductStep1 } from "./item-product-step1"
interface IProps {
  item: ComBoPackingSelected
}
export const ItemNewProductPackingStep1 = observer(({ item }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const { data } = useCreatePackingWarehousesContext();


  const onDeleteItem = () => {
    data.dataNewProduct = data.dataNewProduct.filter(x => x.id !== item.id);
  }
  const onDeleteItemProduct = (obj) => {
    item.products = item.products.filter(x => x.id !== obj.id);
    let check = data.dataNewProduct.find(x => x.type_temp === "other");
    if (!check || check?.products.length === 0) {
      data.dataNewProduct = data.dataNewProduct.filter(x => x.type_temp !== "other");
    }
    forceUpdate();
  }

  return <div className="flex flex-col w-full border-b py-2">
    {item.type_temp === "other" ?
      <div className=" w-full justify-center bg-gray-50 flex flex-col px-4 space-y-1 py-2 h-[50px]">
        <span className="text-lmd font-medium text-black">{t("other")}</span>
      </div>
      :
      <div className=" w-full justify-between flex-row bg-gray-50 flex items-center px-4 space-y-1 py-2 h-[50px]">
        <div className="flex flex-col">
          <span className="text-lmd font-medium text-black">{item.code}</span>
          <span className="text-xs text-gray-700">{item.created_at}</span>
        </div>
        <button className="" onClick={(e) => onDeleteItem()}>
          <IconBase size={16} color={Colors.gray[400]} icon="delete-outline" />
        </button>
      </div>
    }
    <div>
      {item.products?.map((obj, i) =>
        <ItemNewProduct items={obj} onDeleteItemProduct={onDeleteItemProduct} item={item} />
      )}
    </div>
  </div >
})
interface Props {
  items: ProductComBoExtends,
  onDeleteItemProduct: (obj: any) => void
  item: ComBoPackingSelected

}

const ItemNewProduct = observer(({ items, onDeleteItemProduct, item }: Props) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const [isOpen, setOpen] = useState<boolean>(false);
  const handleClick = () => setOpen(!isOpen)
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const { data } = useCreatePackingWarehousesContext()
  const handleInputChange = (obj, e) => {
    const newQuantity = Number(e.target.value);
    obj.qty = newQuantity;
    if (!isNaN(newQuantity)) {
      obj.qty = newQuantity;
    }
    if (obj.qty > 0) {
      obj.selected = true
    } else {
      obj.selected = false
    }
  };

  let dataUnit: ICountingUnit[] = [];
  items.counting_units?.forEach((temp) => {
    if (!items?.qty_product?.find(x => x.counting_unit_id === temp.id)) {
      dataUnit.push(temp)
    }
  })

  const onAddUnit = (value) => {
    let temp = new CountingUnitQuantityModel()
    temp.counting_unit_id = value.counting_unit.id;
    temp.counting_unit_name = value.counting_unit.name;
    temp.qty = value.quantity;
    items.qty_product = [...items.qty_product, temp]
  }

  const onRemoveUnit = (obj) => {
    items.qty_product = items.qty_product.filter(x => x.counting_unit_id !== obj.counting_unit_id)
  }
  const renderTotalQuantity = (item) => {
    let total = 0;
    let ratio: number = 0;
    const lastUnitRatio = items.counting_units![items.counting_units!.length - 1].ratio;
    for (let i = 0; i < items.qty_product.length; i++) {
      const temp = items.qty_product[i];
      const unit = items.counting_units!.find(x => x.id === temp.counting_unit_id);
      if (unit) {
        ratio = lastUnitRatio! / unit.ratio!;
        total += temp.qty! * ratio;

      }
    }

    return <span> {item.qty * total} {item.counting_unit_name}</span>;
  }
  const checkQuantityProduct = () => {
    let isCheck = true
    for (let i = 0; i < items.qty_product.length; i++) {
      const qty = items.qty_product[i]
      if (qty.qty! < 0) {
        isCheck = false
      } else {
        isCheck = true
      }
    }
    return isCheck
  };
  return <div className="w-full">
    <div className="flex flex-col items-start w-full">
      <div className={classNames(" px-3 py-2 flex space-x-2 w-full items-center justify-center", { 'bg-gray-50 ': isOpen == true })} onClick={handleClick}>
        {items.image_ids && items.image_ids?.length > 0 ?
          <ImageView id={items.image_ids[0]} className="w-20 h-12 border" />
          :
          <div className="w-20 h-12 flex justify-center items-center">
            <img src="/images/logo.png" />
          </div>
        }
        <div className="flex flex-col w-1/3">
          <span className="font-medium">{items.name}</span>
          <span className="text-xs text-gray-700">{t("sku")} {items.sku}</span>
        </div>
        <div className="w-1/4 flex-none">
          <Barcode background="transparent" format="CODE128" value={items.barcode!} width={0.9} height={30} fontSize={10} />
        </div>
        <div className="w-1/5 flex flex-col justify-center items-center">
          <span>{t("quantity_packing")}</span>
          <div className="flex flex-col items-start" onClick={(e) => {
            e.stopPropagation()
          }}>
            {items?.qty_product?.map((o, i) =>
              <div key={i} className="flex flex-col items-center">
                <div className="flex space-x-1">
                  {item.type_temp === 'other' ? <input
                    className="focus:outline-none border-b w-10 text-center bg-transparent"
                    value={o.qty || 0}
                    onChange={(e) => {
                      handleInputChange(o, e)
                      e.stopPropagation();
                    }}
                  /> : <span> {o.qty} </span>}

                  <span>{o?.counting_unit_name}</span>
                  {items.qty_product.length > 1 && <button onClick={() => onRemoveUnit(o)}>
                    <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                  </button>
                  }

                </div>
              </div>
            )}
            {dataUnit.length > 0 && item.type_temp === 'other' &&
              <DropdownAddUnit data={dataUnit}
                onSelect={onAddUnit}
              />
            }

          </div>
          {!items.isValidated && data.isValidation && checkQuantityProduct() &&
            <span className="text-sm text-red-300"> {t("error_qty_product")}</span>
          }
        </div>
        <div className="w-1/5 items-end flex justify-end">
          {item.type_temp === 'other' && <button className=" " onClick={(e) => {
            onDeleteItemProduct(items)
            e.stopPropagation();
          }}>
            <IconBase size={16} color={Colors.gray[400]} icon="delete-outline" />
          </button>}
        </div>
      </div>
      <CollapseExtend isOpen={isOpen}>
        <ItemProductStep1 obj={items} renderTotalQuantity={renderTotalQuantity} />
      </CollapseExtend>
    </div>
  </div>

})
