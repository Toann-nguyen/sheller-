import { Dropdown } from "antd";
import { CutSignOfVietNamese } from "core-common";
import { BanksModel } from "core-model";
import { VietqrAPI, } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView, Toast } from "web-components";
interface IProps {
    onSelect?: (item: BanksModel) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: BanksModel;
    disabled?: boolean;
    includes?: number[];
}
export const SelecBanks = observer(({ placeholder, label, onSelect, isFirstSearch, onBlur, item, disabled, includes }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const [banks, setBank] = useState<BanksModel[]>([])
    useEffect(() => {
        VietqrAPI.getBanks().then((res) => {
            if (res.Status) {
                setBank(res.Data)
            }
        })
        .catch(error => {
            Toast("Lấy dữ liệu ngân hàng thất bại", "error")
        })
    }, [])

    useEffect(() => {
        if (isFirstSearch)
            setActiveSearch(isFirstSearch);
    }, [isFirstSearch])

    const onChangeKeyword = (value) => {
        setKeyword(value)
    }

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
        let bankTemp = banks;
        if (keyword) {
            bankTemp = bankTemp.filter(x => x.shortName?.toLowerCase().includes(keyword?.toLowerCase()) || CutSignOfVietNamese(x.name?.toLowerCase()).includes(CutSignOfVietNamese(keyword?.toLowerCase())))

        }
        return <div className="z-[999999] w-full flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {bankTemp && bankTemp.map((item, index) =>
                <button
                    onClick={() => onSelectItem(item)}
                    key={index} className="text-md text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                    <img src={item.logo} className="w-[100px] aspect-[24/9] border bg-white object-cover" />
                    <span>{item.shortName}</span>
                    <span> {"-"}</span>
                    <span className="line-clamp-1">{item.name} </span>
                </button>
            )}
        </div>
    }
    let result = banks.find(x => x.bin == item?.bin)

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                disabled={disabled}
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
                        {item && result ? (
                            <div className="w-full group2 flex flex-row items-center space-x-2">
                                <ImageView src={result?.logo} className="w-[54px] h-[24px] object-cover border border-gray-100 bg-white" />
                                <span className="text-md">{result?.shortName}</span>
                                <span> {"-"}</span>
                                <span className="text-md font-normal text-black line-clamp-1">{result?.name} </span>
                                {!disabled &&
                                    <button
                                        onClick={() => {
                                            setActiveSearch(true)
                                            setTimeout(() => {
                                                inputRef.current?.focus()
                                            }, 200)
                                        }}
                                        className='group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible '
                                    >
                                        <IconBase icon='edit-outline' color={Colors.gray[800]} size={"16px"} />
                                    </button>
                                }
                            </div>
                        ) : (
                            <button className="w-full flex flex-row items-center justify-between border-b-[1px] border-gray-100 py-[2px]">
                                <span className="text-lmd font-normal text-gray-400">{label}</span>
                                <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[500]} />
                            </button>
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
                    border-b-[1px] border-blue-600 w-full hover:none`}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
                }

            </Dropdown>
        </div >
    );
})



