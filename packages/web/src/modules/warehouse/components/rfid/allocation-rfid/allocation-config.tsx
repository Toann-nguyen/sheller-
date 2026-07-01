import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { ListProductVariantOnlyProvider, useAllocationRFIDContext } from "core-modules";
import { IProduct, ProductAPI } from "core-server";
import { AllocationOption, AllocationRFIDStep } from "core/src/based/servers/params/allocation-rfid.param";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { hideLoading, showLoading } from "web-common";
import { IconBase, ImageView } from "web-components";

export const AllocationConfigRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext()

    return <div className="px-3 py-3 w-1/3 flex flex-col space-y-2">
        {data.type === AllocationOption.RFID &&
            <ConfigRFID />
        }
        {data.type === AllocationOption.PRODUCT &&
            <ConfigProduct />
        }

    </div>
})

const ConfigRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext()
    if (AllocationRFIDStep.ADD !== data.step)
        return <div></div>

    // if (AllocationRFIDStep.ADD !== data.step)
    //     return <div className="flex flex-col">
    //         <span className="font-medium">{t("config_tag")}:</span>
    //         <div className="flex flex-col space-y-1">
    //             <CheckBox label={t("barcode_in_rfid")!} size="xs"
    //                 onChange={(checked) => data.config_allocation!.is_barcode_tag = checked ? 1 : 0}
    //                 checked={data.config_allocation?.is_barcode_tag === 1}
    //                 disabled={AllocationRFIDStep.SUCCESS === data.step}
    //             />
    //             <CheckBox label={t("lock_tag")!} size="xs"
    //                 onChange={(checked) => data.config_allocation!.is_key_tag = checked ? 1 : 0}
    //                 checked={data.config_allocation?.is_key_tag === 1}
    //                 disabled={AllocationRFIDStep.SUCCESS === data.step}
    //             />
    //             <CheckBox label={t("change_password")!} size="xs"
    //                 onChange={(checked) => data.config_allocation!.is_change_password_tag = checked ? 1 : 0}
    //                 checked={data.config_allocation?.is_change_password_tag === 1}
    //                 disabled={AllocationRFIDStep.SUCCESS === data.step}
    //             />
    //         </div>
    //     </div>
    return <div className="p-4 bg-gray-50">
        <span className="text-lmd text-orange-400">{t("warning_tag_rfid")}</span>
    </div>
})


const ConfigProduct = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext()
    const [keyword, setKeyword] = useState<string>();
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);

    const inputRef = useRef<any>();
    const onSelectItem = async (item) => {
        setActiveDropdonw(false)
        showLoading()
        data.product = item;
        if (item.counting_units) {
            data.product!.counting_unit_id = item.counting_units[0].id;
            data.product!.counting_unit_name = item.counting_units[0].name;
        }
        let res = await ProductAPI.getRFIDProducts({ product_id: item.id });
        if (res.Status) {
            if (res.Data.data.length > 0) {
                data.product!.qtyRFID = res.Data.data[0].qty_rfid;
            } else {
                data.product!.qtyRFID = [];
            }
        }
        hideLoading();
    }

    console.log('data.product?.qtyRFID', data.product?.qtyRFID)

    let qtyInWarehouse = data.product?.qty?.find(x => String(x.warehouse_id) === String(data.warehouse?.id));
    let qtyWithCountingUnit = qtyInWarehouse?.qty_detail?.available?.find(x => String(x.counting_unit_id) === String(data.product?.counting_unit_id));
    let qtyRFIDInWarehouse = data.product?.qtyRFID?.find(x => String(x.warehouse_id) === String(data.warehouse?.id));
    let qtyRFIDWithCountingUnit = qtyRFIDInWarehouse?.qty_detail?.using?.find(x => String(x.counting_unit_id) === String(data.product?.counting_unit_id));
    let totalQty = (qtyWithCountingUnit?.qty || 0) - (qtyRFIDWithCountingUnit?.qty || 0);
    
    return <Dropdown
        overlayStyle={{ zIndex: 99999 }}
        placement='bottomLeft'
        trigger={['click']}
        dropdownRender={() => <SelectProduct
            keyword={keyword}
            onSelect={onSelectItem} />
        }
        disabled={data.step === AllocationRFIDStep.SUCCESS}
        open={isActiveDropdonw}
    // onOpenChange={(value) => setActiveDropdonw(value)}
    >
        {data.product ?
            <div
                onClick={(e) => { e.stopPropagation() }}
                className="flex flex-row space-x-2 w-full">
                {data.product.image_ids && data.product.image_ids.length > 0 ?
                    <ImageView id={data.product.image_ids[0]} className='w-20 h-12 object-contain' />
                    :
                    <img src={'/images/logo.png'} className='w-20 h-12 object-contain' />
                }
                <div className="flex flex-row justify-between w-full">
                    <div className="flex flex-col space-y-1">
                        <span className="text-lmd font-medium text-black line-clamp-1">{data.product.name}</span>
                        <span className="text-lxs block">SKU: {data.product.sku}</span>
                        <div className="flex flex-row space-x-1">
                            <input className={classNames("border-b focus:outline-none w-20 text-center",
                                {
                                    "border-red-400": data.product.quantity === 0 && data.isChecked,
                                }
                            )}
                                placeholder="0"
                                value={data.product.quantity}
                                disabled={data.step === AllocationRFIDStep.SUCCESS}
                                onChange={(e) => {
                                    e.stopPropagation()
                                    if (isNaN(Number(e.target.value)) || !totalQty) {
                                        data.product!.quantity = 0
                                    } else {
                                        if (Number(e.target.value) > totalQty) {
                                            data.product!.quantity = totalQty
                                        } else {
                                            data.product!.quantity = Number(e.target.value)
                                        }
                                    }
                                }}
                            />
                            <span>/{totalQty || 0}</span>
                            <Dropdown
                                disabled={data.step === AllocationRFIDStep.SUCCESS}
                                trigger={['click']}
                                menu={{
                                    items: data.product?.counting_units ? data.product?.counting_units?.map(x => {
                                        return {
                                            key: x.id!,
                                            label: x.name,
                                        }
                                    }) : [],
                                    onClick: (e) => {
                                        let couting = data.product?.counting_units?.find(x => String(x.id) === e.key);
                                        if (couting) {
                                            data.product!.counting_unit_id = couting.id;
                                            data.product!.counting_unit_name = couting.name;
                                        }
                                    }
                                }}
                            >
                                <button className="flex flex-row items-center space-x-1">
                                    <span>{data.product.counting_unit_name}</span>
                                    <IconBase icon="arrowdown" size={16} />
                                </button>
                            </Dropdown>
                        </div>

                    </div>
                    {data.step === AllocationRFIDStep.ADD &&
                        <div className="flex flex-col justify-between">
                            <button
                                onClick={() => {
                                    data.product = undefined;
                                    setActiveDropdonw(true)
                                }}
                                className="text-blue-400">
                                <IconBase icon="reload1-outline" size={16} color={"currentColor"} />
                            </button>
                            <button
                                onClick={() => { data.product = undefined }}
                                className="text-gray-500 hover:text-red-400">
                                <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                            </button>
                        </div>
                    }
                </div>
            </div>
            :
            <div className="">
                {isActiveDropdonw ?
                    <div className="border-b-[1px] w-[500px]  flex flex-row items-center space-x-2">
                        <IconBase icon="search-outline" size={16} />
                        <input
                            autoFocus
                            placeholder={t('search_product')!}
                            ref={inputRef}
                            // onBlur={onBlurChange}
                            onChange={(e) => {
                                setKeyword(e.target.value);
                                e.stopPropagation();
                            }}
                            className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
                        />
                    </div>
                    :
                    <button onClick={() => { setActiveDropdonw(true) }} className="w-[260px] h-[120px] text-gray-500 flex flex-row items-center space-x-2 justify-center border border-dashed rounded-md">
                        <IconBase icon="product-outline" size={40} color={"currentColor"} />
                        <span className="text-llg">{t("add_product")}</span>
                    </button>
                }
            </div>
        }
    </Dropdown>
})


interface ISelectProductProps {
    onSelect?: (item: IProduct) => void;
    keyword?: string;
}

const SelectProduct = observer(({ onSelect, keyword }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('common')
    let provider = useMemo(() => {
        let p = new ListProductVariantOnlyProvider();
        p.pageSize = 5;
        p.setFilter({ type: "simple,group,bundle" })
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: IProduct) => {
        onSelect && onSelect(item)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"list-product-rfid"} className="flex flex-col w-full overflow-y-auto">
            {provider.data.length > 0 &&
                <InfiniteScroll
                    dataLength={provider.data.length} //This is important field to render the next data
                    next={() => {
                        provider.fetchMore()
                    }}
                    scrollThreshold={-50}
                    hasMore={provider.hasMore}
                    // refreshFunction={data_provider.refreshData}
                    loader={<div className="w-full items-center justify-center flex">
                        <Spin />
                    </div>}
                    scrollableTarget="list-product-rfid"
                >
                    {provider.data.map((item, index) =>
                        <div
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden justify-between w-full flex px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b border-gray-100">
                            <div className="flex space-x-2 items-center">
                                {item.image_ids && item.image_ids.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className='w-20 h-12 object-contain' />
                                    :
                                    <img src={'/images/logo.png'} className='w-20 h-12 object-contain' />
                                }
                                <div>
                                    <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                    <span className="text-lxs block">SKU: {item.sku}</span>
                                </div>

                            </div>
                            <Barcode value={item.barcode} width={1} height={30} fontSize={10} />
                        </div>
                    )}
                </InfiniteScroll>
            }
            {provider.isFetchData &&
                <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                    <Spin />
                </div>
            }
        </div>
    </div>
})