import { Dropdown } from "antd";
import classNames from "classnames";
import { ItemAttribute, ItemAttributeTemplate } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    onSelect?: (item: ItemAttributeTemplate) => void;
    onBlur?: () => void;
    label?: string;
    item?: ItemAttribute;
    disabled?: boolean;
}

export const DropdownSingleSelectContainer = observer(({ label, onSelect, onBlur, item, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);

    const onSelectItem = (itemSelect) => {
        item!.value = [itemSelect.id]
    }

    const renderDropdown = () => {
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {item?.options?.map((itemMap, index) =>
                <button
                    onClick={() => {
                        onSelectItem(itemMap)
                        setActiveDropdonw(false)
                    }}
                    key={index} className={classNames("text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100",
                        { ' bg-gray-100': item?.value?.includes(itemMap.id) }
                    )}>
                    <span className="line-clamp-1">{itemMap.name}</span>
                </button>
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
                    <button className="w-full flex flex-row items-center justify-between border-b-[1px] border-gray-100 py-[2px]">
                        <span className="text-lmd font-normal text-gray-500">{strValue || label}</span>
                        <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[500]} />
                    </button>
                </div>
            </Dropdown>
        </div >
    );
})