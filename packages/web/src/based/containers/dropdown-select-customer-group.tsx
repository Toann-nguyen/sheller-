import { Dropdown } from "antd";
import { isNullOrUndefined } from "core-common";
import { CustomerType } from "core-service";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "../components/common";

interface IProps {
    disabled?: boolean
    customerGroupId?: number
    label?: string
    onSelect?: (item: CustomerType) => void;
    clear?: () => void;
}
export const DropdownSelectCustomerGroup = observer(({ clear, disabled, customerGroupId, onSelect, label }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const { cacheStore } = useCoreStores()
    const [t] = useTranslation("common");
    const data = useMemo(() => {
        return cacheStore.listCustomerTypes
    }, [])

    console.log(cacheStore.listCustomerTypes, "type")

    const renderDropdown = () => {
        let customerGroup = data
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[200px] h-[288px] flex rounded-b flex-col overflow-y-auto bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {customerGroup.length > 0 && customerGroup.map((item, index) =>
                <button
                    key={index}
                    onClick={() => {
                        onSelect && onSelect(item)
                        setActiveDropdonw(false);
                    }}
                    className="w-full h-[36px] flex flex-row px-3 py-2 space-x-2 hover:bg-gray-100 border-b border-gray-100"
                >
                    {item.name}
                </button>
            )}
            {customerGroup.length == 0 &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    }

    const renderView = () => {
        let customerGroup = data.find(x => x.id == customerGroupId);
        return <button className="text-start font-medium px-3 py-2 border rounded-sm relative">
            <span>{customerGroup?.name}</span>
            <button className="absolute -top-2 -right-2"
                onClick={(e) => {
                    clear && clear()
                    e.stopPropagation();
                }}
            >
                <IconBase icon="close" size={16} color={Colors.red[400]} />
            </button>
        </button>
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
            {!isNullOrUndefined(customerGroupId) ?
                <div>
                    {renderView()}
                </div>
                :
                <button className="text-start font-medium px-3 py-2 space-x-1 border border-gray-100 rounded-sm">
                    <button>{t(label || "all")}</button>
                    <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[700]} />
                </button>
            }
        </Dropdown>
    </div>

})