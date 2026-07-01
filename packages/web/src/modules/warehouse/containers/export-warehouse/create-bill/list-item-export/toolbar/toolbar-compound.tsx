import { Dropdown, Modal } from "antd";
import { WarehouseExportProductsContextType } from "core-modules";
import { IProduct, PackageExport } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalChoiceQuickProductsForTransition } from "src/modules/warehouse/components/export-warehouse/modals/modal-quick-select-item-for-transition/modal-choice-quick-products";
import { IconBase } from "web-components";
import { TabSelect } from "./dropdown-select-by-tab";
interface IProps {
    context: any;
}
export const ToolbarSelectByTab = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { addItemTransferWithoutReference } = useContext(context) as WarehouseExportProductsContextType
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: (IProduct | PackageExport)[]) => {
        addItemTransferWithoutReference(items);
        setActiveDropdonw(false);
    }

    console.log('add_product_transitionV1')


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
        window.eventEmiter.on("add_product_transition_warehouse", handleFocusActive);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.eventEmiter.off("add_product_transition_warehouse", handleFocusActive);
        };
    }, []);

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()} className="flex flex-row w-full justify-between px-3 mb-1 bg-gray-50 pb-2">
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={()=><TabSelect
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
            <ModalChoiceQuickProductsForTransition onCloseModal={(value) => onCloseModalQuick(value)} onSelect={onSelectItem} />
        </Modal>
    </div>
})

