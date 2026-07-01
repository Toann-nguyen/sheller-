
import { Dropdown, Spin } from "antd";
import { IUser } from "core-model";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";
import { Colors } from "../assets/colors";
interface IProps {
    onSelect?: (item: any) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    id?: number;
    value?: any
    disabled?: boolean;
}



export const SelectNation = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, id, disabled, value }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [data, setData] = useState<any[]>([])
    const inputRef = useRef<any>();

    const mock = (success, timeout = 1000) => {
        return new Promise<{ Status: boolean, data: any[] }>((resolve, reject) => {
            setTimeout(() => {
                if (success) {
                    resolve({
                        Status: true,
                        data: [
                            { id: 1, country_code: 84, country_name: "Việt Nam", url: "https://e7.pngegg.com/pngimages/423/677/png-clipart-vietnam-flag-vietnam-flag-wave-objects-flags-thumbnail.png" },
                            { id: 2, country_code: 856, country_name: "Lào", url: "https://banner2.cleanpng.com/20180423/daw/kisspng-flag-of-laos-national-flag-flags-of-asia-china-flag-5addf0b13b5c21.3074628615244945132431.jpg" },
                            { id: 3, country_code: 855, country_name: "campuchia", url: "https://icon2.cleanpng.com/20180401/lkq/kisspng-flag-of-cambodia-french-indochina-map-cambodia-5ac0a3784ec645.4231725315225742003227.jpg" },
                            { id: 4, country_code: 66, country_name: "Thái Lan", url: "https://icon2.cleanpng.com/20171221/wle/flag-of-thailand-vector-elements-5a3bd9cfb2b001.7140337915138718237319.jpg" },
                            { id: 5, country_code: 63, country_name: "Philippin", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Flag_of_the_Philippines.svg/800px-Flag_of_the_Philippines.svg.png" },
                        ]
                    });
                } else {
                    reject({ message: 'Error' });
                }
            }, timeout);
        });
    }

    useMemo(async () => {
        if (isActiveDropdonw) {
            const res: { Status: boolean, data: any[] } = await mock(true, 1000);
            if (res.Status) {
                setData(res.data);
            }
        }
    }, [isActiveDropdonw])


    useMemo(async () => {
        if (isActiveDropdonw) {
            onFetchData(true)
            const res: { Status: boolean, data: any[] } = await mock(true, 1000);
            setTimeout(() => {
                onFetchData(false)
            }, 1000)
            if (res.Status) {
                setData(res.data);
            }
        }
    }, [keyword])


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
            setKeyword("")
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item: IUser) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let dataTemp = data;
        if (excludeIds)
            dataTemp = dataTemp.filter(x => !excludeIds?.includes(x.country_code!))
        console.log(dataTemp, "kinhhhhh")
        return <div className=" z-[999999] w-[402px] flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50 relative"
        >
            <div className="overflow-y-auto h-[calc(100%-38px)] w-full">
                {dataTemp.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index} className="text-ellipsis items-center border-b-[1px] overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                        <div className="flex flex-row space-x-1">
                            {item?.image_ids && item?.image_ids.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                :
                                <img className="w-16 h-9 border object-cover"
                                    src={item.url}
                                />
                            }
                            <div className="flex flex-col items-start">
                                <div className="text-left">
                                    <span className="font-medium">{item.country_name}</span>
                                </div>
                            </div>
                        </div>
                    </button>
                )}
                {dataTemp.length == 0 && isFetchData &&
                    <div className="flex flex-col items-center justify-center w-[402px] h-[300px]">
                        <Spin />
                    </div>
                }
                {dataTemp.length == 0 && !isFetchData &&
                    <div className="flex flex-col items-center justify-center w-[402px] h-[300px]">
                        <span>{t("data_not_found")}</span>
                    </div>
                }
            </div>
        </div>
    }

    const renderView = () => {
        let item = value;
        if (!value) {
            item = data.find(x => x.id === id);
        }
        return <div className="w-full group2 flex flex-col items-start" >
            <div className="text-md font-normal flex flex-col text-black w-full py-[8px]" onClick={e => e.stopPropagation()}>
                <div className="flex flex-row items-center space-x-2 mb-1">
                    <div className="flex flex-col">
                        <span className="">{item?.name}</span>
                    </div>
                </div>
            </div>
            {!disabled &&
                <button
                    onClick={() => {
                        setActiveSearch(true)
                        setTimeout(() => {
                            inputRef.current?.focus()
                        }, 200)
                    }}
                    className="underline text-blue-400 text-lsm"
                >
                    {t("select_other_shipping_partner")}
                </button>
            }
        </div>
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
                        {id || value ? (
                            renderView()
                        ) :
                            <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                                <IconBase icon="add-outline" size={'16px'} color={Colors.blue[600]} />
                            </button>
                        }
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
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        />
                    </div>

                }
            </Dropdown >
        </div >
    );
})



