import { Dropdown } from "antd";
import { ManageCustomerGroupModel } from "core-model";
import { CustomerAPI } from "core-server";

import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: ManageCustomerGroupModel) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    disabledButtonAdd?: boolean;
    excludeIds?: number[]
}
export const SelectGroupCustomerContainer = observer(({ excludeIds, placeholder, onSelect, disabledButtonAdd, isFirstSearch, onBlur }: IProps) => {
    const [t, i18n, ready] = useTranslation('promotion')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false);
    const [groupCustomer, setGroupCustomer] = useState<ManageCustomerGroupModel[]>([])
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

    const onSelectItem = (item: ManageCustomerGroupModel) => {
        onSelect && onSelect(item)
    }
    // CustomerAPI.getCustomerGroupList({ page: page, page_size: page_size, ...filter })
    useEffect(() => {
        if (isActiveDropdonw) {
            CustomerAPI.getCustomerGroupList({ page: "", page_size: 100, is_active: 1 }).then((res) => {
                if (res.Status) {
                    setGroupCustomer(res.Data.data)
                }
            })
        }
    }, [isActiveDropdonw])

    console.log("group", groupCustomer);
    

    const renderDropdown = () => {
        
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[350px] flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {groupCustomer.filter(x => x.name?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim())).map((item, index) =>
                <div
                    onClick={() => onSelectItem(item)}
                    key={index} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">

                    <span className="line-clamp-1">{item.name}</span>
                </div>
            )}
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
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                {(!isActiveSearch && !disabledButtonAdd) ?
                    <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                        <IconBase icon="add-outline" size={'16px'} color={Colors.blue[600]} />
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
                    h-6 w-[350px] hover:none`}
                        onFocus={() => {
                            // setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>
        </div >
    );
})

