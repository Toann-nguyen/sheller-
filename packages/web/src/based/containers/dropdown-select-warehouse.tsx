import { Dropdown } from "antd";
import { IWarehouseAddress } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "../components/common";
import { ImageView } from "../components/custom";

interface IProps {
    disabled?: boolean
    warehouseId?: number
    label?: string
    onSelect?: (item: IWarehouseAddress) => void;
    clear?: () => void;
    children?: React.ReactNode;
}
export const DropdownSelectWarehouse = observer(({ children, clear, disabled, warehouseId, onSelect, label }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const { cacheStore } = useCoreStores()
    const [t] = useTranslation("common");


    const renderDropdown = () => {
        let users = cacheStore.warehouses
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[600px] h-[288px] flex rounded-b flex-col overflow-y-auto bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {users.length > 0 && users.map((item, index) =>
                <button
                    key={index}
                    onClick={() => {
                        onSelect && onSelect(item)
                        setActiveDropdonw(false);
                    }}
                    className="w-full h-[72px] flex flex-row px-3 py-2 space-x-2 hover:bg-gray-100 border-b border-gray-100"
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
            {/* {users.length == 0 && isFetchData &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <Spin />
                </div>
            } */}
            {users.length == 0 &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    }

    const renderUserSelect = () => {
        let warehouse = cacheStore.warehouses.find(x => x.id == warehouseId);
        return <div className=" text-start font-medium px-3 py-2 border rounded-sm relative">
            <span>{warehouse?.name}</span>
            <span className="absolute cursor-pointer -top-2 -right-2"
                onClick={(e) => {
                    clear && clear()
                    e.stopPropagation();
                }}
            >
                <IconBase icon="close" size={16} color={Colors.red[400]} />
            </span>
        </div>
    }

    return <div className="relative  flex-col flex text-start">
        <Dropdown
            disabled={disabled}
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomRight'
            trigger={['click']}
            dropdownRender={() => renderDropdown()}
            open={isActiveDropdonw}
            onOpenChange={(value) => {
                setActiveDropdonw(value)
            }}
        >
            {children ? children :
                <>
                    {warehouseId ?
                        <div>
                            {renderUserSelect()}
                        </div>
                        :
                        <button
                            
                            onClick={() => { setActiveDropdonw(true) }}
                            className="text-start font-medium px-3 py-2 space-x-1 border border-gray-100 rounded-sm">
                            <span>{t(label || "all")}</span>
                            <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[700]} />
                        </button>
                    }
                </>
            }
        </Dropdown>
    </div>

})