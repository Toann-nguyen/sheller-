import { Dropdown } from "antd";
import { ObjectNameSettingPrice } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: ObjectNameSettingPrice) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: any[];
    label?: string;
    item?: ObjectNameSettingPrice
}
export const DropdownCustomerObject = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const { cacheStore } = useCoreStores();
    const onSelectItem = (item: ObjectNameSettingPrice) => {
        onSelect && onSelect(item)
        setActiveDropdonw(false)
        setActiveSearch(false)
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
                {customerType.length === 0 &&
                    <div className="w-full h-full  px-3  flex justify-center items-center">
                        <span>{t('no_object')}</span>
                    </div>
                }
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
                    if (value) {
                        setActiveSearch(true)
                    } else {
                        setActiveSearch(false)
                    }
                }}
            >
                {(!isActiveSearch) ? (
                    <button className="flex flex-row items-center space-x-1 h-6">
                        <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                        <span className="text-lxs text-blue-400">{label || "Thêm"}</span>
                    </button>
                )
                    :
                    <button className="py-[2px] flex border-b h-6">
                        <span className="text-lmd text-gray-500">{t('choose_object')}</span>
                    </button>
                }

            </Dropdown>
        </div >
    );
})



