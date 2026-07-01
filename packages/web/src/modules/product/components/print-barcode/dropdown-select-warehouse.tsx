import { Dropdown } from "antd";
import { IWarehouseAddress } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: IWarehouseAddress) => void;
    label?: string;
    value?: IWarehouseAddress
}
export const DropdownSelectWarehouse = observer(({ label, onSelect, value }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const { sessionStore } = useCoreStores();

    const onSelectItem = (item: IWarehouseAddress) => {
        onSelect && onSelect(item)
        setActiveDropdonw(false)
    }

    const renderDropdown = () => {
        let warehouses = sessionStore.role_working?.warehouse;
        return <div className=" z-[999999] w-full flex rounded-b flex-col bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            <div className="flex flex-col overflow-y-auto h-[100px] border-b border-gray-100">
                {warehouses && warehouses?.length > 0 && warehouses?.map((item, index) =>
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
                    <span className="text-md text-gray-500">{value && value?.name ? value.name : label}</span>
                    <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
                </button>
            </Dropdown>
        </div >
    );
})


