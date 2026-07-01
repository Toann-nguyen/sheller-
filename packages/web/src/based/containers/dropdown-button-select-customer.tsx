import { Dropdown, Spin } from "antd";
import { CustomerModel } from "core-model";
import { ListCustomerProvider } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useMemo, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "../components/common";
import { BaseListProvider } from "../components/list";

interface IProps {
    disabled?: boolean
    onSelect?: (item: CustomerModel) => void;
    customer?: CustomerModel;
    label?: string
    clear?: () => void;
}
export const DropdownButtonSelectCustomer = observer(({ clear, disabled, customer, onSelect, label }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [t] = useTranslation("common");

    let provider = useMemo(() => {
        let p = new ListCustomerProvider();
        p.pageSize = 10;
        return p;
    }, [])

    useEffect(() => {
        provider.setFilter({
            pageSize: 10,
        })
        provider.refreshData()
    }, [])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

    const renderView = (item, index) => {
        return (
            <button
                key={index}
                onClick={() => {
                    onSelect && onSelect(item)
                    setActiveDropdonw(false);
                }}
                className="w-full h-[72px] flex flex-row justify-between px-3 py-2 hover:bg-gray-100 border-b border-gray-100">
                <div className="flex flex-row space-x-2">
                    <div className='w-[52px] h-[52px] rounded-full bg-gray-50 border border-gray-200 flex flex-row justify-center items-center'>
                        {item.avatar ?
                            <img className=' object-cover w-full h-full rounded-full' src={item.avatar} />
                            :
                            <IconBase icon="profile-outline" size={23} />
                        }
                    </div>
                    <div className='flex flex-col items-start'>
                        <span className="text-lmd font-medium mb-1">{item.name}</span>
                        <div className="w-full flex flex-row items-start space-x-2">
                            <IconBase icon="call-outline" size={14} />
                            <span className="text-lmd">{item.phone_number}</span>
                        </div>
                        <div className="w-full flex flex-row items-start space-x-2">
                            <IconBase icon="mail-outline" size={14} />
                            <span className="text-lmd">{item.email}</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col h-full items-center justify-center">
                    <span className="text-lmd font-medium">{t("customer")}</span>
                </div>
            </button>
        )
    }

    const renderDropdown = () => {
        return <div id={"table-select-availabel-data"} className=" z-[999999] w-[600px] h-[288px] flex rounded-b flex-col overflow-y-auto bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {provider.data.length > 0 &&
                <BaseListProvider<any> data_provider={provider}
                    delegate={(item, index) => renderView(item, index)}
                />
            }
            {provider.isFetchData &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <Spin />
                </div>
            }
            {!provider.isFetchData &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    }

    const renderCustomerSelect = () => {
        return (
            <button className="text-start font-medium p-1.5 border rounded-sm relative">
                <span>{customer?.fullname}</span>
                <button className="absolute -top-2 -right-2"
                    onClick={(e) => {
                        clear && clear()
                        e.stopPropagation();
                    }}
                >
                    <IconBase icon="close" size={16} color={Colors.red[400]} />
                </button>
            </button>
        )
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
            {customer ?
                <div>
                    {renderCustomerSelect()}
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