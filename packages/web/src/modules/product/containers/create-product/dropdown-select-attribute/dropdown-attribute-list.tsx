import { Dropdown, Modal } from "antd";
import { ListOptionAttributeProvider } from "core-modules";
import { ItemAttributeCreateProduct } from "core-server";
import debounce from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalCreateAttribute } from "../modal-create-attribute/modal-create-attribute";
import "../modal-create-attribute/modal-create-attribute.css";

interface IProps {
    onSelect?: (item) => void;
    onBlur?: () => void;
    label?: string;
    item?: ItemAttributeCreateProduct;
    disabled?: boolean;
    isFirstSearch?: boolean;
    excludeIds?: any[];
}

export const DropdownAttributeListContainer = observer(({ label, onSelect, onBlur, item, isFirstSearch, disabled, excludeIds }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'modal_create_attribute' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const inputRef = useRef<any>();
    const [closeModal, onCloseModal] = useState<boolean>(false)
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)

    useEffect(() => {
        if (isFirstSearch)
            setActiveSearch(isFirstSearch);
    }, [isFirstSearch])

    let provider = useMemo(() => {
        let p = new ListOptionAttributeProvider();
        p.pageSize = 10;
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword })
        provider.refreshData()
    }, [keyword])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 200)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let list_attribute = provider.data;
        if (excludeIds)
            list_attribute = list_attribute.filter(x => !excludeIds?.includes(x.id!))

        return <div id={"scrollableDiv1"} className=" z-[999999] w-[250px] flex rounded-b flex-col bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            <div className="flex flex-col overflow-y-auto h-[200px] border-b border-gray-100">
                {list_attribute?.map((itemMap, index) =>
                    <button
                        onClick={() => onSelectItem(itemMap)}
                        key={index}
                        className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100"
                    >
                        <span className="line-clamp-1">{itemMap.name}</span>
                    </button>
                )}
            </div>
            <button className="w-full py-3 flex flex-row items-center justify-center space-x-1 text-blue-400 hover:bg-blue-600 hover:text-white"
                onClick={() => onCloseModal(true)}
            >
                <IconBase icon="add-outline" size={12} color={'currentColor'} />
                <span className="text-lxs">{t('title')}</span>
            </button>
        </div>
    }

    return (
        <div className="relative w-1/2 pl-[90px] flex-col flex">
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
                    <div className="w-full">
                        <button className="flex flex-row space-x-1 items-center h-6">
                            <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                            <span className="text-lxs text-blue-400">{t('add_more_infor')}</span>
                        </button>
                    </div>
                )
                    :
                    <input
                        autoFocus
                        placeholder={t('choice') || ''}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                        className={`focus:outline-none bg-transparent text-black text-md
            border-b-[1px] border-gray-100 w-full hover:none h-6`}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>

            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                onCancel={() => {
                    onCloseModal(false);
                }}
                className='ant-create-attribute'
            >
                <ModalCreateAttribute onCloseModal={(value) => onCloseModal(value)} />
            </Modal>
        </div >
    );
})