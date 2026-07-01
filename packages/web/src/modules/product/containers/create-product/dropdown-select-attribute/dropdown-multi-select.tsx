import { Dropdown } from "antd";
import { ItemAttribute, ItemAttributeTemplate } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";

interface IProps {
    onSelect?: (item: ItemAttributeTemplate[]) => void;
    onBlur?: () => void;
    label?: string;
    item?: ItemAttribute;
    disabled?: boolean;
}

export const DropdownMultiSelectContainer = observer(({ label, onSelect, onBlur, item, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);

    const onSelectItem = (itemMap) => {
        if (item?.value?.includes(itemMap.id)) {
            item!.value = item.value.filter(x => x !== itemMap.id);
        } else {
            item!.value = [...item?.value || [], itemMap.id];
        }
    }

    const renderDropdown = () => {
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {item?.options?.map((itemMap, index) =>
                <div key={index} className='flex flex-row items-center w-full hover:bg-gray-50'>
                    <CheckBox primary
                        onChange={() => onSelectItem(itemMap)}
                        checked={item?.value?.includes(itemMap.id)}
                    />
                    <span className='text-md text-gray-900'>{itemMap.name}</span>
                </div>
            )}
        </div>
    }

    let strValue;
    if (item?.value && item.value.length > 0) {
        let temp = item.options.filter(x => item?.value?.includes(x.id));
        if (temp.length > 0)
            strValue = temp.map(x => x.name).join(", ")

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
                <div className="w-full">
                    {strValue ? (
                        <button className="w-full h-[22px] flex flex-row items-center border-b-[1px] border-gray-100 py-[2px]">
                            <span className="text-md font-normal text-black">{strValue}</span>
                        </button>
                    ) : (
                        <button className="w-full h-[22px] flex flex-row items-center justify-between border-b-[1px] border-gray-100 py-[2px]">
                            <span className="text-lmd font-normal text-gray-500">{label || ''}</span>
                            <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[500]} />
                        </button>
                    )}
                </div>
            </Dropdown>
        </div >
    );
})