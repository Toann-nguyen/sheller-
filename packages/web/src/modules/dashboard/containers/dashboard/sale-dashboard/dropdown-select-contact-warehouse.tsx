import { Dropdown } from "antd";
import classNames from "classnames";
import { WarehouseModel } from "core-model";
import { ListOwarehouseProvider } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useMemo, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseListProvider, IconBase, Loading } from "web-components";

interface Iprops {
    disabled?: boolean
    owarehouse_id?: number
    label?: string
    onSelect?: (item: WarehouseModel) => void;
    clear?: () => void;
}

export const DropdownSelectContactWarehouse = observer(({ disabled, owarehouse_id, label, onSelect, clear }: Iprops) => {
    const [t,] = useTranslation("dashboard");
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [_, forceUpdate] = useReducer(x => x + 1, 0)

    const onSelectItem = (item: WarehouseModel) => {
        onSelect && onSelect(item)
    }

    let provider = useMemo(() => {
        let p = new ListOwarehouseProvider();
        p.pageSize = 25;
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.refreshData()
        }
    }, [isActiveDropdonw])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

    const renderItem = (item, index) => {
        return (
            <div>
                {item.id && <button
                    onClick={() => onSelectItem(item)}
                    key={index}
                    className={classNames("w-full flex flex-row px-3 py-2 border-b border-gray-100 hover:bg-gray-100",
                        { "bg-gray-50": item.id == owarehouse_id }
                    )}>
                    <span className="text-md">{item?.name}</span>
                </button>
                }
            </div>
        )

    }
    const renderDropdown = () => {
        return (
            <div className="z-[999999] w-[400px] flex rounded-b flex-col bg-white border shadow-lg shadow-cyan-500/50"        >
                {provider.data.length > 0 &&
                    <div className="flex flex-col overflow-y-auto h-[300px]" id="table-select-availabel-data">
                        <BaseListProvider<any> data_provider={provider!}
                            delegate={renderItem}
                        />
                    </div>
                }
                {provider.data.length === 0 && !provider.isFetchData &&
                    <div className="h-[300px] flex flex-col justify-center items-center overflow-y-auto" >
                        <span>{t("product_not_found")}</span>
                    </div>
                }
                {provider.isFetchData && provider.data.length === 0 &&
                    <div className="h-[300px] flex flex-col justify-center items-center" >
                        <Loading />
                    </div>
                }
            </div>
        )
    }

    const renderOwarehouseSelect = () => {
        let owarehouse = provider.data.find(x => x.id == owarehouse_id);
        return <button className="text-start font-medium px-3 py-2 border rounded-sm relative">
            <span>{owarehouse?.name}</span>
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

    return (
        <div className="relative flex-col flex">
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
                {owarehouse_id ?
                    <div>
                        {renderOwarehouseSelect()}
                    </div>
                    :
                    <button className='space-x-1 flex flex-row items-center border border-gray-100 px-3 py-2'>
                        <span className="text-lmd">{t(label || "all")}</span>
                        <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[700]} />
                    </button>
                }
            </Dropdown>
        </div >
    );
})


