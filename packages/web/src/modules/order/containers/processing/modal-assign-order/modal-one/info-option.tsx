import { Spin } from "antd";
import { ListWareHouseAssignOrderModalType, ListWareHousesModalContext } from "core-modules";
import { IOrder } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { ItemSaleOrder } from "./item-sale-order";
import { ItemWarehouse } from "./item-warehouse";
interface IProps {
    orderItem: IOrder
    wareHouseSelectError: string,
    setItemSelected: (item: any) => void,
    itemSelected: any

}
export const InfoOption = observer(({ orderItem, wareHouseSelectError, itemSelected, setItemSelected }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
    const { listData, loading } = useContext(ListWareHousesModalContext) as ListWareHouseAssignOrderModalType;

    return <div className="w-full flex flex-row">
        <div className="w-[45%] flex flex-col">
            <div className="h-[94px] pt-[10px] flex flex-col flex-none justify-between border-b">
                <span className="mx-4 text-lmd font-medium text-gray-900">{t('customer_buy')}:</span>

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
            <div className="mx-4 flex justify-between items-center">
                <div className="flex flex-row py-3 space-x-2">
                    <span className="text-lmd font-medium">{t('process_warehouse')}:</span>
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
                    <div className="w-full h-full flex justify-center items-center">
                        <Spin />
                    </div>
                }
                {!loading && listData?.map((item, i) =>
                    <ItemWarehouse orderItem={orderItem} item={item} i={i} itemSelected={itemSelected} setItemSelected={setItemSelected} />
                )}
            </div>
        </div>
    </div>

})