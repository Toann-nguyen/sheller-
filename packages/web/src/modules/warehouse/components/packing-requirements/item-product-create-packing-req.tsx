import classNames from "classnames";
import { CountingUnitQuantityModel } from "core-model";
import { WarehousePackingReqProductsContextType } from "core-modules";
import { ICountingUnit, ProductPackingReqExtends } from "core-server";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CollapseExtend, DropdownAddUnit, IconBase, ImageView } from "web-components";
import { ItemProduct } from "./item-product";

interface IProps {
  item: ProductPackingReqExtends;
  context: any;
}
export const ItemProductCreatePackingReq = observer(({ item, context }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const [isOpen, setOpen] = useState<boolean>(false);
  const handleClick = () => setOpen(!isOpen)
  const { removeProduct } = useContext(context) as WarehousePackingReqProductsContextType;

  const handleInputChange = (obj, e) => {
    const newQuantity = Number(e.target.value);
    if (!isNaN(newQuantity)) {
      obj.qty = newQuantity;
    } else {
      obj.qty = 1;
    }
    if (!newQuantity) {
      obj.qty = 1;
    }
  };

  const onAddUnit = (value) => {
    let temp = new CountingUnitQuantityModel()
    temp.counting_unit_id = value.counting_unit.id;
    temp.counting_unit_name = value.counting_unit.name;
    temp.qty = value.quantity;
    item.request_qty = [...item.request_qty, temp]
  }

  const onRemoveUnit = (obj) => {
    item.request_qty = item.request_qty.filter(x => x.counting_unit_id !== obj.counting_unit_id)
  }

  const onChangeUnit = (obj, unit) => {
    item.request_qty = item?.request_qty.map((u) => {
      if (u.counting_unit_id == obj.counting_unit_id) {
        u.counting_unit_id = unit.id;
        u.counting_unit_name = unit.name;
      }
      return u;
    })
  }

  let dataUnit: ICountingUnit[] = [];
  item.counting_units.forEach((temp) => {
    if (!item?.request_qty?.find(x => x.counting_unit_id === temp.id)) {
      dataUnit.push(temp)
    }
  })

  return <div className="flex flex-col w-full border-b py-2 ">
    <div className={classNames(" px-3 py-2 flex space-x-2 w-full items-center justify-center", { 'bg-gray-50 ': isOpen == true })}
      onClick={handleClick}
    >
      {item.image_ids && item.image_ids?.length > 0 ?
        <ImageView id={item.image_ids[0]} className="w-20 h-12 border" />
        :
        <div className="w-20 h-12 flex justify-center items-center">
          <img src="/images/logo.png" />
        </div>
      }
      <div className="flex flex-col w-1/3">
        <span className="font-medium">{item.name}</span>
        <span className="text-xs text-gray-700">{t("sku")} {item.sku}</span>
      </div>
      <div className="w-1/4 flex-none">
        <Barcode background="transparent" format="CODE128" value={item.barcode!} width={0.9} height={30} fontSize={10} />
      </div>
      <div className="w-1/5 flex flex-col justify-center items-center">
        <span>{t("quantity_packing")}</span>
        <div className="flex flex-col items-start" onClick={(e) => {
          e.stopPropagation()
        }}>
          {item?.request_qty?.map((obj, i) =>
            <div key={i} className="flex flex-col items-center">
              <div className="flex space-x-1">
                <input
                  className="focus:outline-none border-b w-10 text-center bg-transparent"
                  value={obj.qty || 0}
                  onChange={(e) => {
                    handleInputChange(obj, e)
                    e.stopPropagation();
                  }}
                />
                <span>{obj.counting_unit_name}</span>
                {
                  item?.request_qty.length > 1 && <button onClick={() => {
                    onRemoveUnit(obj)
                  }}>
                    <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                  </button>
                }
              </div>
            </div>
          )}
          {dataUnit.length > 0 &&
            <DropdownAddUnit data={dataUnit}
              onSelect={onAddUnit}
            />
          }
        </div>
      </div>
      <div className="w-1/5 items-end flex justify-end">
        <button onClick={(e) => {
          removeProduct(item)
          e.stopPropagation()
        }}>
          <IconBase size={16} color={Colors.gray[400]} icon="delete-outline" />
        </button>
      </div>
    </div>
    <CollapseExtend isOpen={isOpen}>
      <ItemProduct obj={item} />
    </CollapseExtend>
  </div>
})
