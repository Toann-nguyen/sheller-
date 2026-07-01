import { Dropdown } from "antd"
import classNames from "classnames"
import { useCreatePackingWarehousesContext } from "core-modules"
import { PackingOrderExtends, PackingPackageModel, SaleOrderItemExtend } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import { useRef, useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, ButtonIcon, CheckBox, IconBase, ImageView } from "web-components"
import { SetupPackageModal } from "./item-package-selection/modal-setup-pack/modal-setup-pack"
import { PackageSelection } from "./package-selection"

interface IProps {
  item: PackingOrderExtends
}

export const ItemOrderInPackingStep2 = observer(({ item }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const { data, packingOnePackage } = useCreatePackingWarehousesContext()
  let totalPack = data.data_package.filter(x => x.order_id === item.id && x.products && x.products.length > 0);


  const handlePackingItem = async () => {
    try {
      showLoading()
      await packingOnePackage(item)
    } catch (error) {
      hideLoading()
    } finally {
      hideLoading()
    }
  }

  return <div className="flex flex-col w-full border-b">
    <div className="flex flex-row items-center justify-between  border-b bg-gray-50">
      <div className="flex flex-row items-center w-7/12 py-2">
        <CheckBox checked={item.selected} onChange={() => item.selected = !item.selected} />
        <div className=" h-full flex flex-col space-y-1 ">
          <span className="text-lmd font-medium text-black">#{item.code}</span>
          <span className="text-lxs">{t("created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
        </div>
      </div>
      <div className="w-2/12">
        <span className="font-medium"> {totalPack.length} {t("pack")}</span>
      </div>
      <div className="w-2/12 flex justify-end pr-3 ">
        <button onClick={handlePackingItem}
          className="items-center flex space-x-1">
          <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
          <span className="text-blue-400 underline"> {t("add_to_one_pack")}</span>
        </button>
      </div>
    </div>
    <div>
      {item.sales_order_items?.map((obj, i) =>
        <ItemProduct obj={obj} key={i} item={item} />
      )}
    </div>
  </div >
})
interface IItemProduct {
  obj: SaleOrderItemExtend;
  item: PackingOrderExtends;
}

const ItemProduct = observer(({ obj, item, }: IItemProduct) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const { data } = useCreatePackingWarehousesContext()
  const [isOpenPack, setOpenPack] = useState<boolean>(false);
  const [flag, setFlag] = useState(1);

  const renderPack = () => {
    let totalPack = data.data_package.filter(x => x.order_id === item.id && x.products
      && x.products.length > 0
      && x.products.find(y => y.id === obj.id));

    return <div className="grid grid-cols-2 gap-x-4">
      {totalPack.map((pack, index) =>
        <ItemPackage pack={pack} key={index} index={index} order={item} />
      )}
    </div>
  }
  const checkQty = () => {
    let isCheck = true;
    for (let i = 0; i < obj.qty_packing.length; i++) {
      let temp = obj.qty_packing[i];
      if (temp.qty! > 0) {
        isCheck = false
      } else {
        isCheck = true
      }
    }
    return isCheck
  }

  return <div className="px-3 py-2 group2 hover:bg-gray-50 ">
    <div className="flex flex-row space-x-2 w-full items-center relative" >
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
      <div className="w-1/12 flex-none">
        <Barcode format="CODE128" value={obj.sku || ""} width={0.7} height={32} fontSize={11} />
      </div>
      <div className="w-2/12 pl-10 flex flex-col  text-gray-900">
        <div className="flex space-x-2">
          <span className="w-20 text-end">{t("packing_setup")}: </span>
          <div>
            {obj.qty_packing!.map(temp => <div>
              <span> {temp.qty} </span>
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
      <div className=" flex flex-col  text-gray-900">
        <div className="invisible group2-hover:visible">
          <Dropdown
            trigger={["click"]}
            dropdownRender={()=><PackageSelection
              item={obj}
              order={item}
              onClose={() => setOpenPack(false)}
              flag={flag}
            />}
            open={isOpenPack}
            onOpenChange={(value) => {
              setOpenPack(value)
              setFlag(flag + 1)
            }}
          >
            <div>
              <ButtonBase label={t("add_pack")!} size="xs" template="ActionBlueNoBorder"
                iconLeft="add-outline" />
            </div>
          </Dropdown>
        </div>

        {!obj.isValidated && data.isValidation && !checkQty() &&
          <span className="text-sm text-red-300"> {t("error_product_packing")}</span>
        }
      </div>
      <div className=" items-end">
        {renderPack()}
      </div>
    </div>
  </div >
})


interface IPackProps {
  pack: PackingPackageModel;
  index: number;
  order: PackingOrderExtends;
}
const ItemPackage = ({ pack, index, order }: IPackProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const { data, onDeletePack } = useCreatePackingWarehousesContext()
  let totalPack = data.data_package.filter((x, i) => i >= 3 && x.order_id === order.id);


  return <>
    {index < 3 &&
      <Dropdown
        trigger={["click"]}
        dropdownRender={()=><MenuAction pack={pack} item={order} />}
      >
        <button key={index} className="space-x-1 text-blue-400 flex flex-row items-center">
          <IconBase icon="product-outline" size={16} color={"currentColor"} />
          <span> {pack.code}</span>
        </button>
      </Dropdown>
    }
    {index === 3 &&
      <Dropdown
        trigger={["click"]}
        dropdownRender={()=><MorePackage order={order} />}
      >
        <button className="flex justify-start">
          <span className="text-blue-400 underline">{totalPack.length} {t("other_pack")}</span>
        </button>
      </Dropdown>
    }
  </>
}

interface IMenuProps {
  pack: PackingPackageModel;
  item: PackingOrderExtends

}
const MenuAction = ({ pack, item }: IMenuProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const { data, onDeletePack } = useCreatePackingWarehousesContext()
  const refModal = useRef<any>()
  return <div className="flex flex-col bg-white shadow-lg border">
    <button
      onClick={() => {
        refModal.current?.open()
      }}
      className="flex flex-row items-center px-3 py-1 border-b space-x-2 hover:bg-gray-50">
      <IconBase icon="edit-outline" size={16} color={"currentColor"} />
      <span>{t("edit_pack")}</span>
    </button>
    <button className="flex flex-row items-center px-3 py-1 border-b space-x-2 hover:bg-gray-50">
      <IconBase icon="printer-outline" size={16} color={"currentColor"} />
      <span>{t("print_pack")}</span>
    </button>
    <button onClick={() => onDeletePack(pack.code!)}
      className="flex flex-row items-center px-3 py-1 border-b space-x-2 hover:bg-gray-50">
      <IconBase icon="delete-outline" size={16} color={"currentColor"} />
      <span>{t("delete_pack")}</span>
    </button>
    <SetupPackageModal packItem={pack} item={item} ref={refModal} />
  </div>
}

interface IMorePackageProps {
  order: PackingOrderExtends
}

const MorePackage = ({ order }: IMorePackageProps) => {
  const { data, onDeletePack } = useCreatePackingWarehousesContext()
  let totalPack = data.data_package.filter((x, index) => index >= 3 && x.order_id === order.id && x.products.length > 0);
  const renderItem = (pack, index) => {
    let totalQuantity = pack.products?.map(x => Number(x.qty_in_pack)).reduce((partialSum, a) => partialSum + a, 0) || 0;
    return <button key={index} className={classNames("flex flex-row items-center px-1 border-b space-x-2 hover:bg-gray-50",
      { "text-black": totalQuantity == 0 }, { "text-blue-400": totalQuantity > 0 })}>
      <IconBase icon="product-outline" size={16} color={"currentColor"} />
      <span>{pack.code}</span>
      <div className="flex flex-row">
        <ButtonIcon icon="edit-outline" size="xxs" />
        <ButtonIcon icon="printer-outline" size="xxs" />
        <ButtonIcon icon="delete-outline" size="xxs"
          onClick={() => onDeletePack(pack.code!)}
        />
      </div>
    </button>
  }
  return <div className="flex flex-col bg-white shadow-lg border">
    {totalPack.map((pack, index) =>
      renderItem(pack, index)
    )}
  </div>
}
