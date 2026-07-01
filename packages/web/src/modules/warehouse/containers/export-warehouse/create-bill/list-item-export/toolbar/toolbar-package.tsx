import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { PACKGE_STATUS } from "core-model";
import { ListPackageWarehouseProvider, WarehouseExportProductsContextType, useCreateExportWarehousesContext } from "core-modules";
import { PackageExport } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { IconBase } from "web-components";
interface IProps {
    context: any
}

interface ISelectPackageProps {
    onSelect?: (item: PackageExport[]) => void;
    keyword?: string;
}

export const ToolbarPackage = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { addPackage } = useContext(context) as WarehouseExportProductsContextType
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items) => {
        addPackage(items);
        setActiveDropdonw(false);
    }


    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'F2') {
                onCloseModalQuick(true);
            }
            if (event.key === 'F1') {
                inputRef.current.focus();
                setActiveDropdonw(true);
            }
        };

        const handleFocusActive = () => {
            if (inputRef && inputRef.current) {
                inputRef.current.focus();
            }
            setActiveDropdonw(true);
            divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }

        window.addEventListener('keydown', handleKeyDown);
        window.eventEmiter.on("add_package", handleFocusActive);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.eventEmiter.off("add_package", handleFocusActive);
        };
    }, []);

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()} className="flex flex-row w-full justify-between px-3  bg-gray-50 pb-2 pt-1">
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={()=><SelectPackage
                keyword={keyword}
                onSelect={onSelectItem} />}
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            <div className="border-b-[1px] w-[500px] border-gray-500 flex flex-row items-center space-x-2">
                <IconBase icon="search-outline" size={16} />
                <input
                    // autoFocus
                    placeholder={t('search_package_scan')!}
                    ref={inputRef}
                    // onBlur={onBlurChange}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value);
                        e.stopPropagation();
                    }}
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
                // onFocus={() => {
                //     setActiveDropdonw(true);
                // }}
                />
            </div>
        </Dropdown>
        <button
            onClick={() => onCloseModalQuick(true)}
        >
            <span className="text-lxs font-normal text-blue-400">{t('choice_quick')}</span>
        </button>
    </div>
})

const SelectPackage = observer(({ onSelect, keyword }: ISelectPackageProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const { data } = useCreateExportWarehousesContext()

    let provider = useMemo(() => {
        let p = new ListPackageWarehouseProvider();
        p.setFilter({
            status: PACKGE_STATUS.STATUS_FINISHED,
            warehouse_id: data.warehouse.id,
            reference_exculde_export: 1
        })
        p.pageSize = 5
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        keyword && provider.setFilter({
            query: keyword,
            status: PACKGE_STATUS.STATUS_FINISHED,
            warehouse_id: data.warehouse.id,
            // reference_exclude: 1
            reference_exculde_export: 1
        })
        provider.refreshData()
    }, [keyword, data.ship_by_vendor_info])

    const onSelectItem = (item: any) => {
        onSelect && onSelect([item])
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[900px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"package-select-scroll"} className="flex flex-col w-full overflow-y-auto">
            {provider.data.length > 0 &&
                <InfiniteScroll
                    dataLength={provider.data.length} //This is important field to render the next data
                    next={() => {
                        provider.fetchMore()
                    }}
                    style={{ overflow: "none" }}
                    scrollThreshold={-50}
                    hasMore={provider.hasMore}
                    // refreshFunction={data_provider.refreshData}
                    loader={<div className="w-full items-center justify-center flex">
                        <Spin />
                    </div>}
                    scrollableTarget="package-select-scroll"
                >
                    {provider.data.map((item: PackageExport, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                            <div className="flex flex-row w-full">
                                <Barcode value={item?.code || ""} width={1} height={28} displayValue={true} fontSize={10} marginLeft={0} background={"transparent"} />
                                <div className="flex flex-col flex-[0.5] items-start space-y-1 py-2">
                                    <span className="text-lmd font-medium">{item?.transport_code}</span>
                                    <span className="text-lmd font-medium">{item?.code}</span>
                                    <span className="text-lmd text-gray-700 ">#{item.order_info?.code}</span>
                                </div>
                                <div className="flex pt-2 flex-1 flex-col space-y-1 items-start">
                                    <span className="text-lmd font-medium">{t("shipping_to")}: {item?.shipping_address?.name} - {item?.shipping_address?.phone_number}</span>
                                    <span className="text-lmd font-normal">{t("address")} {item?.shipping_address?.ward}, {item?.shipping_address?.district}, {item?.shipping_address?.province}</span>
                                </div>
                            </div>
                        </button>
                    )}
                </InfiniteScroll>
            }
            {provider.isFetchData &&
                <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                    <Spin />
                </div>
            }
            {!provider.isFetchData && provider.data.length === 0 &&
                <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    </div>
})