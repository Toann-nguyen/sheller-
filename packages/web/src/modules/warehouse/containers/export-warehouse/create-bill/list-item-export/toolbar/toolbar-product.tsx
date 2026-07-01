import { Dropdown, Modal, Spin } from "antd";
import classNames from "classnames";
import { ListProductVariantOnlyProvider, WarehouseExportProductsContextType } from "core-modules";
import { IProduct } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { ModalChoiceQuickProducts } from "src/based/containers/modal-choice-quick-products/modal-choice-quick-products";
import { IconBase, ImageView } from "web-components";
// import "./modal-choice-quick-products/modal-choice-quick-products.css";
interface IProps {
    context: any;
    warehouseId?: number
}
export const ToolbarProduct = observer(({ context, warehouseId }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { addProductItem } = useContext(context) as WarehouseExportProductsContextType
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: IProduct[]) => {
        addProductItem(items);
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
        window.eventEmiter.on("add_product_fix_other", handleFocusActive);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.eventEmiter.off("add_product_fix_other", handleFocusActive);
        };
    }, []);

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()} className="flex flex-row w-full justify-between px-3  bg-gray-50 pb-2 pt-1">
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
        <button
            onClick={() => onCloseModalQuick(true)}
        >
            <span className="text-lxs font-normal text-blue-400">{t('choice_quick')}</span>
        </button>
        <Modal
            closable={false}
            open={closeModalQuick}
            footer={null}
            onCancel={() => {
                onCloseModalQuick(false);
            }}
            className='ant-product-quick'
        >
            <ModalChoiceQuickProducts
                onCloseModal={(value) => onCloseModalQuick(value)}
                onSelect={onSelectItem}
                warehouseId={warehouseId}
            />
        </Modal>
    </div>
})

interface ISelectProductProps {
    onSelect?: (item: IProduct[]) => void;
    keyword?: string;
    warehouseId?: number;
}

const SelectProduct = observer(({ onSelect, keyword, warehouseId }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListProductVariantOnlyProvider();
        p.pageSize = 5;
        p.filter = { type: "bundle,group,simple" }
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword, is_service: 0 })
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

    const renderItem = (item, index) => {
        return <button
            onClick={() => onSelectItem(item)}
            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
            {item?.image_ids && item?.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                :
                <img className="w-16 h-9 border object-cover"
                    src="/images/logo.png"
                />
            }
            <div className="flex flex-col w-full text-left space-y-1">
                <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                <span className="text-lxs">{item.sku}</span>
                <div className="flex flex-row w-full">
                    <div className="w-4/12">
                        <span className="text-lxs">{t('barcode')}: {item.barcode}</span>
                    </div>
                    <div className="w-8/12">
                        {renderQuantityUnit(item)}
                    </div>
                </div>
            </div>
        </button>
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"product-fix-other-scroll"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="product-fix-other-scroll"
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
            {provider.data.length === 0 && !provider.isFetchData &&
                <div className="w-full items-center justify-center flex h-[300px]">
                    <span className="text-lmd font-medium text-gray-400">{t('data_not_found')}</span>
                </div>
            }
        </div>
    </div>
})