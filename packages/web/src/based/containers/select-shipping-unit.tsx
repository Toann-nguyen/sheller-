import { Dropdown } from "antd";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: number) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: number;
}
export const SelectShippingUnitContainer = observer(({ placeholder, label, onSelect, isFirstSearch, onBlur, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();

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

    const onSelectItem = (item) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        const data = [
            {
                label: 'ghn',
                src: '/images/dvvc-no-color/ghn.svg',
                src_color: '/images/dvvc-color/ghn.svg',
                connect: true
            },
            {
                label: 'ahamove',
                src: '/images/dvvc-no-color/ahamove.svg',
                src_color: '/images/dvvc-color/ahamove.svg',
                connect: true
            },
            {
                label: 'ghtk',
                src: '/images/dvvc-no-color/ghtk.svg',
                src_color: '/images/dvvc-color/ghtk.svg',
                connect: false
            },
            {
                label: 'lalamove',
                src: '/images/dvvc-no-color/lalamove.svg',
                src_color: '/images/dvvc-color/lalamove.svg',
                connect: false
            },
            {
                label: 'viettel',
                src: '/images/dvvc-no-color/viettel.svg',
                src_color: '/images/dvvc-color/viettel.svg',
                connect: true
            }
        ];

        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            <div className="w-full overflow-y-auto max-h-[260px]">
                {data.map((item) =>
                    <button
                        onClick={() => onSelectItem(1)}
                        key="" className="text-ellipsis overflow-hidden flex-none w-full flex flex-row py-[6px] hover:bg-gray-100
                border-b-[1px] border-gray-100">
                        <div className="flex flex-row items-center space-x-2">
                            <img src={item.src_color} className="w-16 h-6 rounded-[1px]" />
                            <div className="flex flex-col items-start">
                                <span className="text-md font-normal text-black">{item.label}</span>
                                <span className="text-lxs font-normal">{t('vendor_from')}: Khải - 0965874213</span>
                            </div>
                        </div>
                    </button>
                )}
            </div>
            <div className="w-full h-[40px] flex items-center justify-center border-t-[1px] border-gray-100">
                <div className="flex flex-row items-center space-x-1">
                    <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                    <span className="text-lxs font-normal text-blue-400">{t('add_shipping_unit')}</span>
                </div>
            </div>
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
                    <div className="w-full">
                        {item && (
                            <div className="w-full flex flex-col">
                                <div className="w-full flex flex-col mb-[6px]">
                                    <div className="flex flex-row items-center space-x-2 mb-1">
                                        <img src={"/images/dvvc-color/ghtk.svg"} className="w-16 h-6 border rounded-[1px]" />
                                        <span className="text-lmd font-medium text-black mb-1">Giaohangtietkiem</span>
                                    </div>
                                    <span className="text-lxs font-normal mb-[2px]">{t('address')}: 67A Trương Định, HBT, HN</span>
                                    <span className="text-lxs font-normal mb-[2px]">{t('mst')}: 12345789</span>
                                    <span className="text-lxs font-normal mb-[2px]">{t('vendor_from')}/{t('shipper')}: Khải - 0965874213</span>
                                    <span className="text-lxs font-normal">{t('email')}: khailt@ows.com.vn</span>
                                </div>
                                <span className="font-normal text-lxs text-blue-400">{label || ''}</span>
                            </div>
                        )}
                    </div>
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
                        className={`focus:outline-none bg-transparent text-black text-md
                    border-b-[1px] border-gray-100 w-full hover:none`}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>
        </div >
    );
})



