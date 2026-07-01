import { Dropdown, Modal } from "antd";
import { ICountingUnit } from "core-server";
import { cacheService } from "core-service";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalCreateUnitProduct } from "./create-product/modal-create-unit-product/modal-create-unit-product";
import "./create-product/modal-create-unit-product/modal-create-unit-product.css";
interface IProps {
    onSelect?: (item: ICountingUnit) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    is_setting_price?: boolean
}
export const SelectUnitsCreateProductContainer = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, is_setting_price }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const [closeModal, onCloseModal] = useState<boolean>(false)

    useEffect(() => {
        if (isFirstSearch)
            setActiveSearch(isFirstSearch);
    }, [isFirstSearch])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item: ICountingUnit) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let counting_units = cacheService.counting_units;
        if (excludeIds)
            counting_units = counting_units.filter(x => !excludeIds?.includes(x.id!))
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            <div className="flex flex-col overflow-y-auto h-[200px] border-b border-gray-100">
                {counting_units.filter(x => x.name?.includes(keyword.trim())).map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100">
                        <span className="line-clamp-1">{item.name}</span>
                    </button>
                )}
            </div>
            <button className="w-full py-3 flex flex-row items-center justify-center space-x-1 text-blue-400 hover:bg-blue-600 hover:text-white"
                onClick={() => onCloseModal(true)}
            >
                <IconBase icon="add-outline" size={12} color={'currentColor'} />
                <span className="text-lxs">{t('add_new_unit')}</span>
            </button>
        </div>
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                    if (value) setActiveSearch(true)
                }}
            >
                {(!isActiveSearch) ? (
                    <button className="flex flex-row items-center space-x-1 h-6">
                        <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                        <span className="text-lxs text-blue-400">{t('add_unit')}</span>
                    </button>
                )
                    :
                    <input
                        autoFocus
                        placeholder={placeholder || t('choice') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                        className={`focus:outline-none bg-transparent text-black text-md h-6
                    border-b-[1px] border-gray-100 w-full hover:none`}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>
            {closeModal &&
                <Modal
                    closable={false}
                    open={closeModal}
                    footer={null}
                    onCancel={() => {
                        onCloseModal(false);
                    }}
                    className='ant-create-unit'
                >
                    <ModalCreateUnitProduct onCloseModal={(value) => onCloseModal(value)} is_setting_price={is_setting_price} />
                </Modal>
            }
        </div >
    );
})



