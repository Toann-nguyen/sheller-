import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import { Tooltip } from "antd";
import { QuantityProductWarehouseModel } from "core-model";
import { ProcessOrdersV3Context, ProcessOrdersV3ContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    item: QuantityProductWarehouseModel
    i: number
    lock: any,
    setItemSelected: (item: QuantityProductWarehouseModel) => void
    itemSelected: any
}
export const ItemWArehouseBill = observer(({ item, i, lock, itemSelected, setItemSelected }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
    const { setDataSelect, dataSelect } = useContext(ProcessOrdersV3Context) as ProcessOrdersV3ContextType;
    const warehouseAddress = (item) => {
        return (
            item.warehouse_info?.address +
            ", " +
            item.warehouse_info?.ward?.name +
            ", " +
            item.warehouse_info?.district?.name +
            ", " +
            item.warehouse_info?.province?.name
        );
    }
    return <button onClick={() => setItemSelected(item)} key={i}
        className=" hover:bg-blue-50 bg-gray-50 flex-none flex flex-col  border-r border-gray-200">
        <div className="h-[52px] py-2 flex flex-col justify-center items-center w-[140px] border-b  ">
            <div className="flex flex-row space-x-2 mb-2">
                <button onClick={() => setItemSelected(item)}>
                    {itemSelected == item ?
                        <Icon path={mdiRadioboxMarked}
                            size={"12px"} color={Colors.blue[600]}
                        />
                        :
                        <Icon path={mdiRadioboxBlank}
                            size={"12px"} color={Colors.gray[800]}
                        />
                    }
                </button>
                <Tooltip title={warehouseAddress(item)}>
                    <button className='flex items-center space-x-1 justify-center'>
                        <span className='text-lmd font-medium '>{item.warehouse_info?.name?.length! > 12 ? item.warehouse_info?.name?.slice(0, 12) + "..." : item.warehouse_info?.name}</span>
                        <IconBase icon="infor-outline" size={12} color={Colors.blue[300]} />
                    </button>
                </Tooltip>
            </div>
            <span className='text-lxs'>( {t('order_processing')})</span>
        </div>
        <div className="flex flex-col w-full">
            {dataSelect.map((x, index) => x.sales_order_items && x.sales_order_items?.map((x =>
                <div className="h-[90px] flex flex-row justify-center items-center border-b w-full">
                </div>
            )))}
        </div>
    </button>

})
