import { Dropdown } from "antd";
import { TransferModel } from "core-model";
import { InventoryProductsContextType } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { DropDownSelectRequestPacking } from "./dropdown-select-request-packing";

interface IProps {
    context: any
}
export const ToolbaRequestPackingSelect = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: "create_inventory" })
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { addRequestPackingBill } = useContext(context) as InventoryProductsContextType
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: TransferModel[]) => {
        addRequestPackingBill(items);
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
        onClick={(e) => e.stopPropagation()} className="flex flex-row w-full justify-between px-3 bg-gray-50 pb-2">
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={()=><DropDownSelectRequestPacking
                keyword={keyword}
                onSelect={onSelectItem} />}
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            <div className="border-b-[1px] w-[500px] border-gray-500 flex flex-row items-center space-x-2">
                <IconBase icon="search-outline" size={16} />
                <input
                    placeholder={t('search_req_trasition_code')!}
                    ref={inputRef}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value);
                        e.stopPropagation();
                    }}
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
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

