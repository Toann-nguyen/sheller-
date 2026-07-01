import { Dropdown, Modal, Spin } from "antd";
import classNames from "classnames";
import { ListPackageWarehouseProvider, WarehouseImportProductsContextType } from "core-modules";
import { PackageImportExtend } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { ModalChoiceQuickProducts } from "src/based/containers/modal-choice-quick-products/modal-choice-quick-products";
import { IconBase } from "web-components";
// import "./modal-choice-quick-products/modal-choice-quick-products.css";
interface IProps {
    context: any
}
export const ToolbarPackage = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { addPackageOther } = useContext(context) as WarehouseImportProductsContextType
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items) => {
        addPackageOther(items);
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

        window.addEventListener('keydown', handleKeyDown);
        window.eventEmiter.on("add_product", () => {
            inputRef.current.focus();
            setActiveDropdonw(true);
            divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.eventEmiter.off("add_product", () => {
                inputRef.current.focus();
                setActiveDropdonw(true);
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            });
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
            <ModalChoiceQuickProducts onCloseModal={(value) => onCloseModalQuick(value)} onSelect={onSelectItem} />
        </Modal>
    </div>
})

interface IPackageProductProps {
    onSelect?: (item: PackageImportExtend[]) => void;
    keyword?: string;
}

const SelectPackage = observer(({ onSelect, keyword }: IPackageProductProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListPackageWarehouseProvider();
        p.setFilter({
            status: 3,
        })
        p.pageSize = 5
        return p;
    }, [])

    useEffect(() => {
        provider.setFilter({
            ...provider.filter,
            query: keyword,
        })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: PackageImportExtend) => {
        onSelect && onSelect([item])
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"scrollableDiv3"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="scrollableDiv3"
                >
                    {provider.data.map((item, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                            <div className="flex flex-row w-full">
                                <Barcode value={item?.code || ""} width={1} height={28} displayValue={true} fontSize={10} marginLeft={0} />
                                <div className="flex flex-col items-start space-y-1 py-2">
                                    <span className="text-lmd font-medium">{item?.code}</span>
                                    <span className="text-lmd text-gray-700 ">#{item?.order_info?.code}</span>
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
        </div>
    </div>
})