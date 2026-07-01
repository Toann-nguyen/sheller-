import { Dropdown } from "antd";
import { IWarehouseAddress } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

interface IProps {
    disabled?: boolean
    warehouseId?: number
    label?: string
    onSelect?: (item: IWarehouseAddress) => void;
    clear?: () => void;
    children?: React.ReactNode;
}
export const DropdownSelectWarehouseProductDetail = observer(({ children, clear, disabled, warehouseId, onSelect, label }: IProps) => {
    const [isActiveDropdown, setActiveDropdown] = useState(false);
    const { cacheStore } = useCoreStores()
    const [t] = useTranslation("product", { keyPrefix: "detail" });
    const data = useMemo(() => {
        // onSelect && onSelect(cacheStore.warehouses[0])
        return cacheStore.warehouses
    }, [])


    const renderDropdown = () => {
        let listWareHouse = data
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[600px] h-[288px] flex rounded-b flex-col overflow-y-auto bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {listWareHouse.length > 0 && listWareHouse.map((item, index) =>
                <button
                    key={index}
                    onClick={() => {
                        if (warehouseId === item?.id) {
                            clear && clear()
                        } else {
                            onSelect && onSelect(item)
                        }
                        setActiveDropdown(false);
                    }}
                    className={`w-full h-[72px] flex flex-row px-3 py-2 space-x-2 hover:bg-gray-100 border-b border-gray-100 ${warehouseId === item?.id ? "bg-gray-50" : ""}`}
                >
                    <div className='w-[91px] h-[52px] flex-none bg-gray-50 border border-gray-200 flex flex-row justify-center items-center'>
                        {item?.image_ids && item?.image_ids.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-full h-full object-cover" />
                            :
                            <img className="w-full h-full"
                                src="/images/logo.png"
                            />
                        }
                    </div>
                    <div className='w-full flex flex-col items-start'>
                        <span className="text-lmd font-medium mb-1">{item.name}</span>
                        <span className="text-lmd text-left">{item.address} {item.ward?.name} {item.district?.name} {item.province?.name}</span>
                    </div>
                </button>
            )}
            {/* {listWareHouse.length == 0 && isFetchData &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <Spin />
                </div>
            } */}
            {listWareHouse.length == 0 &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    }

    const renderlistWareHouseSelect = () => {
        let warehouse = data.find(x => x.id == warehouseId);
        return <button className="flex items-center gap-2 text-start px-3 py-2 rounded-sm border border-white focus:border-blue-300">
            <span className="text-lmd text-gray-700">{warehouse?.name}</span>
            <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[700]} />
        </button>
    }

    return <div className="relative  flex-col flex text-start">
        <Dropdown
            disabled={disabled}
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomRight'
            trigger={['click']}
            dropdownRender={() => renderDropdown()}
            open={isActiveDropdown}
            onOpenChange={(value) => {
                console.log(isActiveDropdown)
                setActiveDropdown(value)
            }}
        >
            {warehouseId ?
                <div>
                    {renderlistWareHouseSelect()}
                </div>
                :
                <button className="flex items-center gap-2  text-start px-3 py-2 space-x-1 border border-white focus:border-blue-300 rounded-sm">
                    <button className="text-lmd text-gray-700">{t(label || "all")}</button>
                    <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[700]} />
                </button>
            }
        </Dropdown>
    </div>

})