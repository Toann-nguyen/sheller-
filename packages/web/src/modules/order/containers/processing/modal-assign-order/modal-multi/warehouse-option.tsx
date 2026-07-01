import { Dropdown, Spin } from "antd";
import { QuantityProductWarehouseModel } from "core-model";
import { ListWareHouseAssignOrderModalType, ListWareHousesModalContext } from "core-modules";
import { IOrder } from "core-server";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { ItemWarehouse } from "./item-warehouse";
import { ItemWArehouseBill } from "./item-warehouse-bill";
interface IProps {
    wareHouseSelectError: string;
    showBills: boolean
    showProduct: boolean,
    itemSelected: QuantityProductWarehouseModel,
    setItemSelected: (item: QuantityProductWarehouseModel) => void
    lock: any
    dataLock: IOrder[]
}
export const WarehouseOption = observer(({ dataLock, lock, showBills, wareHouseSelectError, showProduct, itemSelected, setItemSelected }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
    const { listData, loading } = useContext(ListWareHousesModalContext) as ListWareHouseAssignOrderModalType;
    const [isOpen, setOpen] = useState(false)
    const renderDropdown = () => {
        return <div className=' flex flex-col w-[400px] h-[200px] border shadow-lg bg-white'>
            <span className='p-2 text-lxs'>Khu vực: </span>
            <div className=''>
            </div>
        </div>
    }

    return <div className='w-1/2 h-full border-l'>
        <div className='h-10 flex items-center flex-row justify-between p-3'>
            <span className='font-medium'>{t("process_warehouse")}:</span>
            {/* <span className="text-red-400 text-lsm">{wareHouseSelectError}</span> */}
            <Dropdown dropdownRender={()=>renderDropdown()!} trigger={["click"]}
                placement="bottomRight"
                open={isOpen}
                onOpenChange={(open) => {
                    setOpen(open)
                }}
            >
                <button
                    className="w-7 h-7 rounded-full flex justify-center items-center text-gray-500 hover:bg-gray-100 hover:text-blue-400"
                    onClick={(e) => {
                        setOpen(!isOpen)
                        e.stopPropagation()
                    }}
                >
                    <IconBase icon="settings-outline" size={"16px"} color={"currentColor"} />
                </button>
            </Dropdown>

        </div>
        <div className='flex flex-col w-full h-[455px] overflow-y-auto '>
            <div className="flex flex-row flex-1 ">
                {loading &&
                    <div className="w-full h-full flex justify-center items-center">
                        <Spin />
                    </div>
                }
                {!loading && showBills && listData?.map((item, i) =>
                    <ItemWArehouseBill item={item} i={i} key={i} lock={lock} itemSelected={itemSelected} setItemSelected={setItemSelected} />
                )}
                {!loading && showProduct && listData?.map((item, i) =>
                    <ItemWarehouse dataLock={dataLock} lock={lock} item={item} i={i} itemSelected={itemSelected} setItemSelected={setItemSelected} />
                )}
            </div>
        </div>
    </div>

})