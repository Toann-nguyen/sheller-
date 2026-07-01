import { Dropdown, Modal, Spin, Tooltip } from "antd";
import classNames from "classnames";
import { ListProductVariantOnlyProvider, useCreateContractssContext } from "core-modules";
import { IProduct } from "core-server";
import { useCoreStores } from "core-store";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { ModalChoiceQuickProducts } from "src/based/containers/modal-choice-quick-products/modal-choice-quick-products";
import { IconBase, ImageView } from "web-components";
// import "./modal-choice-quick-products/modal-choice-quick-products.css";
interface IProps {
    context?: any;
    warehouseId?: number;
}
export const ToolbarProduct = observer(({ warehouseId, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { addProductToContract } = useCreateContractssContext();
    const { data, changePriceDefault } = useCreateContractssContext()
    const { cacheStore } = useCoreStores();
    const [defaultCustomerType, setDefaultCustomerType] = useState<number>(data.customer_group_id ? data.customer_group_id : cacheStore?.listCustomerTypes[0]?.id!)

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: IProduct[]) => {
        addProductToContract(items);
        setActiveDropdonw(false);
    }

    const dataCustomerGroup = cacheStore?.listCustomerTypes.map((item) => {
        return {
            key: item.id!,
            label: item.name!
        }
    })

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'F2') {
                onCloseModalQuick(true);
            }
            if (event.key === 'F1') {
                event.preventDefault();
                inputRef.current.focus();
                setActiveDropdonw(true);
            }
        };

        const handleActionListener = () => {
            if (inputRef && inputRef.current) {
                inputRef.current.focus();
            }
            setActiveDropdonw(true);
            divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }

        window.addEventListener('keydown', handleKeyDown);
        window.eventEmiter.on("add_product_contract", handleActionListener);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.eventEmiter.off("add_product_contract", handleActionListener);
        };
    }, []);

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()} className="flex flex-row w-full justify-between px-3 pb-2 pt-1">
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={()=><SelectProduct
                warehouseId={warehouseId}
                keyword={keyword}
                onSelect={onSelectItem} />}
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            <div className="border-b-[1px] w-[500px] border-gray-500 flex flex-row items-center space-x-2">
                <IconBase icon="search-outline" size={16} />
                <input
                    // autoFocus
                    placeholder={t('search_product_scan')!}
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
        <div className="flex flex-row space-x-10 items-center">
            <button
                onClick={() => onCloseModalQuick(true)}
            >
                <span className="text-lxs font-normal text-blue-400">{t('choice_quick')}</span>
            </button>
            <Dropdown
                menu={{
                    items: dataCustomerGroup,
                    selectable: true,
                    onClick: (item) => {
                        setDefaultCustomerType(Number(item.key))
                        changePriceDefault(Number(item.key))
                    }
                }}
            >
                <button className="flex flex-row space-x-2 items-center">
                    <span>{t("price1")}:</span>
                    <span>{dataCustomerGroup.find(el => el?.key == defaultCustomerType)?.label}</span>
                    <IconBase icon='arrowdown' size={16} />
                </button>
            </Dropdown>
        </div>
        <Modal
            closable={false}
            open={closeModalQuick}
            footer={null}
            onCancel={() => {
                onCloseModalQuick(false);
            }}
            className='ant-product-quick'
        >
            <ModalChoiceQuickProducts onCloseModal={(value) => onCloseModalQuick(value)} onSelect={onSelectItem}
                warehouseId={warehouseId}
            />
        </Modal>
    </div>
})

interface ISelectProductProps {
    onSelect?: (item: IProduct[]) => void;
    keyword?: string;
    warehouseId?: number
}

const SelectProduct = observer(({ onSelect, keyword, warehouseId }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListProductVariantOnlyProvider();
        p.filter = { type: "bundle,group,simple" }
        p.pageSize = 5;
        return p;
    }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: IProduct) => {
        onSelect && onSelect([item])
    }

    const renderQuantityUnit = (item) => {
        const warehouse = warehouseId && item.qty?.find(x => String(x.warehouse_id) == String(warehouseId))?.qty_detail;

        let lstTemp = item.counting_units.map((unit) => {
            let lstTotalQty: any[] = [];
            for (let index = 0; index < item.qty.length; index++) {
                const element = item.qty[index];
                lstTotalQty = [...lstTotalQty, ...element?.qty_detail?.available];
            }
            let totalWithUnit = lstTotalQty.filter(x => x.counting_unit_id == unit.id).map(x => x.qty).reduce((a, b) => a + b, 0);
            let obj = {
                available: warehouse?.available?.find(x => x.counting_unit_id == unit.id)?.qty || 0,
                saleable: warehouse?.saleable?.find(x => x.counting_unit_id == unit.id)?.qty || 0,
                totalAvailable: totalWithUnit,
                ...unit,
            }
            return obj;
        })
        return <div>
            {lstTemp.map((unit, i) =>
                <div key={i} className="text-lxs space-x-3">
                    <span>{t('in_warehouse')}: {unit.available} {unit.name}/{unit.totalAvailable} {unit.name}</span>
                    <span>{t('saleable')}: {unit.saleable} {unit.name}</span>
                </div>
            )}
        </div>
    }

    const renderItem = (item: IProduct, index) => {
        const warehouse = warehouseId && item.qty?.find(x => String(x.warehouse_id) == String(warehouseId))?.qty_detail;
        let available = "";
        if (warehouse && warehouse?.available && warehouse.available.length > 0) {
            available = warehouse.available.map(x => x.qty + " " + x.counting_unit_name).join(',')
        } else
            available = "0";
        let saleable = "";
        if (warehouse && warehouse?.saleable && warehouse.saleable.length > 0) {
            saleable = warehouse.saleable.map(x => x.qty + " " + x.counting_unit_name).join(',')
        } else
            saleable = "0";

        let totalQuantity = "0";
        item?.qty?.forEach(x => {
            if (x.qty_detail) {
                totalQuantity = x?.qty_detail?.available.map(y => y.qty + " " + y.counting_unit_name).join(',')
            }
        })
        return <button
            onClick={() => onSelectItem(item)}
            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
            {item.image_ids && item.image_ids?.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                :
                <div className="w-16 h-9 flex justify-center items-center">
                    <img src={"/images/logo.png"} className="object-cover" />
                </div>
            }
            <div className="flex flex-col w-full text-left">
                <Tooltip title={item.name} overlayClassName="text-xs">
                    <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                </Tooltip>
                <div>
                    <span className="text-lxs">{item.sku}</span>
                </div>
                <div className="flex flex-row w-full">
                    <div className="w-4/12">
                        <span className="text-lxs">{t('barcode')}: {item.barcode}</span>
                    </div>
                    <div className="w-8/12">
                        {renderQuantityUnit(item)}
                    </div>
                    {/* <div className="w-4/12 text-right">
                        <span className="text-lxs">{t('price')}: {currencyFormat(parseInt(String(item.recent_import_price || 0)))} {CURRENCY_MONEY.VND}</span>
                    </div> */}
                </div>
            </div>
        </button>
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"scrollableDiv2"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="scrollableDiv2"
                >
                    {provider.data.map((item, index) =>
                        renderItem(item, index)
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