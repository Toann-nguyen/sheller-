import { Dropdown } from "antd"
import classNames from "classnames"
import { debounce } from "debounce"
import { observer } from "mobx-react"
import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"

interface IProps {
    data: Array<any>;
    value?: number[]
    onSelect?: (item: any) => void
    onRemove?: (item: any) => void
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    id?: number;
    disabled?: boolean
}

export const SelectCharacteristic = observer(({ onSelect, value, onRemove, data, placeholder, excludeIds, label, id, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "fee_and_code_reconciliation" })
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();


    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectIcon = (item) => {
        onSelect && onSelect(item)
    }

    const onRemoveIcon = (item) => {
        onRemove && onRemove(item)
    }

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            setKeyword("")
        }, 300)
    }

    const renderDropdown = () => {
        let dataDropDown = data
        if (keyword && keyword.length > 0) {
            dataDropDown = data?.filter(x => t(x.label)?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim()))
        }

        return (
            <div className="bg-white shadow-lg h-[300px] overflow-y-auto">
                {dataDropDown?.map((item, index) =>
                    <div
                        onClick={() => { onSelectIcon(item) }}
                        className={classNames("p-2 border-b border-gray-100 flex flex-row justify-between hover:bg-blue-50 cursor-pointer")} key={index}>
                        <div className="flex flex-row space-x-2 items-center">
                            <IconBase icon={item.icon} size={"16px"} color={Colors.black} />
                            <span className="text-md text-gray-900">{t(item.label)}</span>
                        </div>
                        {value?.includes(item.id) && <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onRemoveIcon(item)
                            }}
                        >
                            <IconBase icon={"delete-outline"} size={"16px"} color={Colors.black} />
                        </button>}
                    </div>
                )}
            </div>
        )
    }

    const renderView = () => {
        return (
            <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                <IconBase icon="add-outline" size={'16px'} color={Colors.blue[600]} />
            </button>
        )
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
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
                        {renderView()}
                    </div>
                )
                    :
                    <div onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current.focus();
                        }, 300)
                    }}>
                        <input
                            autoFocus
                            placeholder={placeholder || ""}
                            ref={inputRef}
                            onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md
                            border-b-[1px] border-blue-600 w-full hover:none`}
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        />
                    </div>
                }
            </Dropdown >
        </div >
    )

})