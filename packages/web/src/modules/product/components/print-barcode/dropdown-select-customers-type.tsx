import { Dropdown } from "antd";
import { ObjectNameSettingPrice } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: any[];
    label?: string;
    item?: ObjectNameSettingPrice
}
export const DropdownSelectCustomersType = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, item }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const { cacheStore } = useCoreStores();
    const onSelectItem = (item: ObjectNameSettingPrice) => {
        onSelect && onSelect(item)
        setActiveDropdonw(false)
    }

    const renderDropdown = () => {
        let customerType = cacheStore.listCustomerTypes;
        if (excludeIds)
            customerType = customerType?.filter(x => !excludeIds?.includes(x?.id!))
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            <div className="flex flex-col overflow-y-auto h-[100px] border-b border-gray-100">
                {customerType.length > 0 && customerType?.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100">
                        <span className="line-clamp-1">{item?.name}</span>
                    </button>
                )}
            </div>
        </div>
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                }}
            >
                <button className="h-[22px] flex flex-row justify-between flex-none items-center border-b border-gray-100">
                    <span className="text-md text-gray-500">{item && item?.name ? item.name : label}</span>
                    <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
                </button>

            </Dropdown>
        </div >
    );
})



