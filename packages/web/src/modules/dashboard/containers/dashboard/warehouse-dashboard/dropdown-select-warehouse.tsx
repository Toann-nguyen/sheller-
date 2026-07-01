


import { Dropdown } from "antd";
import classNames from "classnames";
import { IWarehouseAddress } from "core-model";
import { ListWarehouseAddressProvider, useDashboardContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useMemo, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseListProvider, IconBase, Loading } from "web-components";

export const DropdownSelectWarehouse = observer(() => {
    const [t,] = useTranslation("dashboard");
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [_, forceUpdate] = useReducer(x => x + 1, 0)
    const { data } = useDashboardContext()

    const onSelectItem = (item: IWarehouseAddress) => {
        data.filter!.warehouse_id = item.id
        setActiveDropdonw(false)
    }

    let provider = useMemo(() => {
        let p = new ListWarehouseAddressProvider();
        p.pageSize = 25;
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter(
                {
                    is_active: 1
                })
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
            <button
                onClick={() => onSelectItem(item)}
                key={index}
                className={classNames("w-full flex flex-row px-3 py-2 border-b border-gray-100 hover:bg-gray-100",
                    { "bg-gray-50": data.filter!.warehouse_id == item.id }
                )}>
                <span className="text-md">{item?.name}</span>
            </button>
        )
    }

    const renderDropdown = () => {
        return (
            <div className="z-[999999] w-[400px] flex rounded-b flex-col bg-white border shadow-lg shadow-cyan-500/50"        >
                {provider.data.length > 0 &&
                    <div className="flex flex-col overflow-y-auto h-[300px]" id="table-select-availabel-data">
                        <button
                            onClick={() => {
                                data.filter!.warehouse_id = undefined
                                setActiveDropdonw(false)
                            }}
                            className={classNames("w-full flex flex-row px-3 py-2 border-b border-gray-100 hover:bg-gray-100",
                                { "bg-gray-50": data.filter!.warehouse_id == undefined }
                            )}>
                            <span className="text-md">{t("all_warehouse")}</span>
                        </button>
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
                <button className="h-[32px] flex flex-row justify-between flex-none items-center border border-gray-100 px-2 space-x-1">
                    <span className="text-md text-gray-500">{data.filter!.warehouse_id ? provider.data.find(el => el.id == data.filter!.warehouse_id)?.name : t("all_warehouse")}</span>
                    <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
                </button>
            </Dropdown>
        </div >
    );
})




