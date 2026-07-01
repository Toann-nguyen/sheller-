import { Dropdown } from "antd";
import { StatusExChangeOfShippingPartner } from "core-model";
import { debounce } from "debounce";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    activeSearch?: boolean;
    placeholder?: string;
    excludeIds?: (number | string | undefined)[];
    data?: StatusExChangeOfShippingPartner[],
    value?: string,
    onSelect?: (value: StatusExChangeOfShippingPartner) => void
}

export const DropDownSeleShippingPartnerStatus = ({ data, value, activeSearch, onSelect, placeholder, excludeIds }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping_status_exchange');
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();

    const onChangeKeyword = debounce((text) => {
        setKeyword(text)
    }, 500)

    const onSelectItem = (item: StatusExChangeOfShippingPartner) => {
        onSelect && onSelect(item)
    }

    useEffect(() => {
        activeSearch && setActiveSearch(true)
    }, [activeSearch])

    const renderDropdown = () => {
        let dataTemp = data || [];
        if (excludeIds)
            dataTemp = dataTemp?.filter(x => !excludeIds?.includes(x.tracking_code))
        if (keyword) {
            dataTemp = dataTemp?.filter(x => x.name?.toLocaleLowerCase()?.includes(keyword?.toLocaleLowerCase().trim()))
        }
        return <div className=" w-[402px] flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50 relative"
        >
            <div className="overflow-y-auto h-full w-full">
                {dataTemp && dataTemp?.length > 0 && dataTemp.map((item, index) => (
                    <button
                        onClick={(e) => {
                            onSelectItem(item)
                            setActiveDropdonw(false)
                            setActiveSearch(false)
                        }}
                        key={index}
                        className="flex flex-row w-full items-center h-[36px] px-2 hover:bg-gray-50"
                    >
                        <span className="text-md">{item.name}</span>
                    </button>
                ))}
                {dataTemp && dataTemp.length == 0 &&
                    <div className="w-full h-[200px] flex flex-row items-center justify-center">
                        <span>{t("dont_have_data")}</span>
                    </div>
                }
            </div>
        </div>
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                    if (value) setActiveSearch(true)
                    if (!value) setActiveSearch(false)
                }}
            >
                {/* !Boolean(value) || */}
                {!isActiveSearch ?
                    <div className="w-full">
                        <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                            <IconBase icon="add-outline" size={'16px'} color={Colors.blue[600]} />
                        </button>
                    </div>
                    :
                    <div onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current.focus();
                        }, 300)
                    }}>
                        <input
                            placeholder={placeholder || ""}
                            ref={inputRef}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            onFocus={() => {
                                setActiveDropdonw(true)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md
                            border-b-[1px] focus:border-blue-600 w-full hover:none`}
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        />
                    </div>
                }
            </Dropdown >
        </div >
    );
}



