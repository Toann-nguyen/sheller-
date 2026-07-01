import { Spin } from "antd";
import { ListWareHouseAssignOrderModalType, ListWareHousesModalContext } from "core-modules";
import { IOrderV3 } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ItemWarehouseProcessingOrder } from "src/modules/order/containers/processing/modal-assign-order/modal-one/item-warehouse-processing-order";
import { IconBase } from "web-components";
import { ItemSaleOrder } from "./item-sale-order";
interface IProps {
  orderItem: IOrderV3
  wareHouseSelectError: string,
  setItemSelected: (item: any) => void,
  itemSelected: any

}
export const InfoOptionProcessingOrder = observer(({ orderItem, wareHouseSelectError, itemSelected, setItemSelected }: IProps) => {
  const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
  const { listData, loading } = useContext(ListWareHousesModalContext) as ListWareHouseAssignOrderModalType;

  const renderWarehouseSelected = () => {
    if (itemSelected?.warehouse_info?.name) return itemSelected?.warehouse_info?.name;
    return t('no_have')
  }

  return <div className="w-full flex flex-row">
    <div className="w-[45%] flex flex-col">
      <div className="h-[94px] pt-[10px] flex flex-col flex-none justify-between border-b">
        <span className="mx-4 text-lmd font-medium text-gray-900">{t('customer_buy')}: </span>

      </div>
      <div className="h-7 px-3 font-medium flex-none flex flex-row items-center justify-between border-b">
        <span className="text-lmd text-gray-900 ">{t('product')}</span>
        <span className=" text-gray-900">{t('qty')}</span>
      </div>
      <div className='w-full overflow-y-auto'>
        {orderItem?.sales_order_items && orderItem?.sales_order_items.map((product, i) =>
          <ItemSaleOrder product={product} i={i} />
        )}
      </div>
    </div>
    <div className='w-[55%] border-l text-gray-900'>
      <div className="mx-4 flex justify-between items-center gap-4">
        <div className="flex flex-row py-3 space-x-2">
          <span className="text-lmd font-medium line-clamp-1">{t('process_warehouse')}: {renderWarehouseSelected()}</span>
          {wareHouseSelectError &&
            <span className="text-red-400 text-xs">({wareHouseSelectError})</span>
          }
        </div>
        <button className="h-7 w-7 flex-none rounded-full hover:bg-gray-100 text-gray-500 hover:text-blue-400">
          <IconBase icon="settings-outline" size={"16px"} color={"currentColor"} />
        </button>
      </div>
      <div className="w-full flex flex-row flex-none overflow-x-auto">
        {loading &&
          <div className="w-full h-[162px] flex justify-center items-center border-b border-gray-200">
            <Spin />
          </div>
        }
        {!loading && listData?.map((item, i) =>
          <ItemWarehouseProcessingOrder orderItem={orderItem} item={item} i={i} itemSelected={itemSelected} setItemSelected={setItemSelected} />
        )}
      </div>
    </div>
  </div>

})
