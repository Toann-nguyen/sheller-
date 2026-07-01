import { Dropdown } from "antd";
import { ContactModel, CustomerModel, PRODUCT_QUOTE_OBJECT_TYPE } from "core-model";
import { ProductQuoteRecipentModel } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { TabSelectQuoteSubject } from "../creat-product-price-quote/tab-select-quote-recipient-subject";

interface IProps {
    onSelect: (value: ProductQuoteRecipentModel) => void
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    disabledButtonAdd?: boolean;
    excludeIds?: number[]
}

export const DropdownPickCustomer = observer(({ excludeIds, placeholder, onSelect, disabledButtonAdd, isFirstSearch, onBlur }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();

    useEffect(() => {
        setTimeout(() => {
            inputRef.current.focus();
        }, 300)
    }, [])

    useEffect(() => {
        if (isFirstSearch) {
            setActiveDropdonw(true)
            setActiveSearch(isFirstSearch);
        }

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

    const onSelectItem = (item: ContactModel & CustomerModel, type) => {
        let newQuoteRecipient = new ProductQuoteRecipentModel()
        if (type == PRODUCT_QUOTE_OBJECT_TYPE.LEAD) {
            newQuoteRecipient.id = item.id
            newQuoteRecipient.name = item.fullname
        }
        if (type == PRODUCT_QUOTE_OBJECT_TYPE.CUSTOMER) {
            newQuoteRecipient.id = item.id
            newQuoteRecipient.name = item.fullname
        }
        onSelect && onSelect(newQuoteRecipient)
    }

    return <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col w-full">
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={() =>
                <TabSelectQuoteSubject keyword={keyword}
                    onSelect={onSelectItem} />
            }
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            {(!isActiveSearch && !disabledButtonAdd) ?
                <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                    <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                    <span className="text-blue-400">{t('add')}</span>
                </button>
                :
                <input
                    // autoFocus
                    placeholder={placeholder || t('choice') || ""}
                    ref={inputRef}
                    onBlur={onBlurChange}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value)
                    }}
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    border-b-[1px] border-gray-100
                    h-6 w-full hover:none`}
                    onFocus={() => {
                        // setActiveDropdonw(true);
                    }}
                />
            }
        </Dropdown>
    </div>
})

