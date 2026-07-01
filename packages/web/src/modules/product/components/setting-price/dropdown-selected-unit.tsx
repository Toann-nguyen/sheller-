import { Dropdown } from "antd";
import { useCreateProductSettingPriceContext } from "core-modules";
import { ICountingUnit } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: ICountingUnit) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: ICountingUnit
}
export const DropdownSelectedUnits = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });
    const { data } = useCreateProductSettingPriceContext();
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isActiveSearch, setActiveSearch] = useState(false)

    const onSelectItem = (item: ICountingUnit) => {
        onSelect && onSelect(item)
        setActiveDropdonw(false)
    }

    const renderDropdown = () => {
        let counting_units = data.units;
        if (excludeIds)
            counting_units = counting_units?.filter(x => !excludeIds?.includes(x?.counting_unit?.id!))
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            <div className="flex flex-col overflow-y-auto h-[100px] border-b border-gray-100">
                {counting_units?.map((item, index) =>
                    <div className="w-full" key={index}>
                        {item?.counting_unit &&
                            <button
                                onClick={() => onSelectItem(item?.counting_unit!)} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100">
                                <span className="line-clamp-1">{item?.counting_unit?.name}</span>
                            </button>
                        }
                    </div>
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
                    if (value) setActiveSearch(true)
                }}
            >
                <button className="flex flex-row items-center space-x-2 justify-center h-6">
                    <span className="text-lmd text-gray-900">{item && item?.name ? item?.name : t('choose')}</span>
                    <IconBase icon="arrowdown" size={16} />
                </button>
            </Dropdown>
        </div >
    );
})



