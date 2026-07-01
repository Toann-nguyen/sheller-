import { Dropdown } from "antd";
import { CompanyAPI, IProduct } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
interface IProps {
    onSelect?: (item: any) => void;
    onBlur?: () => void;
    placeholder?: string;
    onChangeKeyword?: (value: string) => void;
    name?: string;
}
export const DropdownListQuotePrice = observer(({ name, placeholder, onSelect, onBlur, onChangeKeyword }: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();

    const [data, setData] = useState<any[]>([]);
    useEffect(() => {
        getListCompanyDefine(keyword)
    }, [keyword])

    const getListCompanyDefine = async (keyword) => {
        let param: any = {
            page: 1,
            size: 1000,
            type: 1,
            query: undefined
        }
        if (keyword) {
            param.query = keyword.trim();
        }
        // showLoading();
        await CompanyAPI.getListCompanyDefine(param).then(async (res) => {
            if (res.Status) {
                await setData(res.Data.data);
            }
        })
            .catch((err) => {
                Toast("err.message", "error")
            })
            .finally(() => {
                hideLoading();
            })
    }

    useEffect(() => {
        if (name)
            inputRef.current.value = name;
        else
            inputRef.current.value = "";
    }, [name])

    useEffect(() => {
        setTimeout(() => {
            inputRef.current.focus();
        }, 300)
    }, [])

    const onChangeEnterKeyword = debounce((value) => {
        onChangeKeyword && onChangeKeyword(value);
        setKeyword(value)
        showLoading();
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item: IProduct) => {
        setActiveDropdonw(false);
        onSelect && onSelect(item);
    }

    const renderDropdown = () => {
        if (data.length === 0) return <div></div>;
        return <div className="w-[800px] h-[402px] z-[999999] flex rounded-b flex-col justify-between overflow-y-auto max-h-[358px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {data.map((item, index) =>
                <div key={item.id} onClick={() => onSelectItem(item)} className="flex flex-col gap-[4px] p-[10px] text-[14px] leading-[16px] font-[400] border-b hover:bg-[#F5F5F5] border-[#EEEEEE] cursor-pointer">
                    <div className="font-[500] text-[#141414] ">#HDDMB2024010111001 - Công ty cổ phần Nam Dược {item.tax_code}</div>
                    <div className="text-[#757575] flex items-center gap-[4px]">
                        <IconBase icon="location-outline" color={"#757575"} size={"16px"} />
                        <span className="text-lmd text-left">{t('address')}: {item.address}</span>
                    </div>
                    <div className="flex flex-row items-center">
                        <div className="text-[#757575] flex items-center gap-[4px] w-[200px]">
                            <IconBase icon="clock-outline" color={"#757575"} size={"16px"} />
                            <span className="text-lmd text-left">{`${t('create_at')}: 15/03/2023 `}</span>
                        </div>
                        <div className="text-[#757575] flex items-center gap-[4px]">
                            <IconBase icon="profile-outline" color={"#757575"} size={"16px"} />
                            <span className="text-lmd text-left">{`${t('user_at')}: ${item.representative} `}</span>
                        </div>
                    </div>
                    <div className="flex flex-row items-center">
                        <div className="text-[#757575] flex items-center gap-[4px] w-[200px]">
                            <IconBase icon="clock-outline" color={"#757575"} size={"16px"} />
                            <span className="text-lmd text-left">{`${t('create_sign')}: 15/03/2023 `}</span>
                        </div>
                        <div className="text-[#757575] flex items-center gap-[4px]">
                            <IconBase icon="stamp-outline" color={"#757575"} size={"16px"} />
                            <span className="text-lmd text-left">{`${t('validity ')}: ${item.representative} `}</span>
                        </div>
                    </div>
                    <div className="flex flex-row items-center justify-between">
                        <div className="text-[#757575] flex items-center gap-[4px] ">
                            <IconBase icon="pricing-outline" color={"#757575"} size={"16px"} />
                            <span className="text-lmd text-left">{`${t('value')}: 5.000.000.000 VNĐ `}</span>
                        </div>
                        <div className="flex items-start ml-4">
                            <div className="w-0 h-0 border-t-[20px] border-t-transparent border-r-[8px] border-r-blue-100"></div>
                            <div className="h-5 min-w-[80px] flex items-center justify-center gap-1 bg-blue-100 p-1 text-blue-600 flex-none">
                                <span className="text-lmd">Nguyên tắc</span>
                            </div>
                            <div className="w-0 h-0 border-b-[20px] border-b-transparent border-l-[8px] border-l-blue-100"></div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    }

    return (
        <div className="relative w-full flex-col flex p-3">
            <Dropdown
                overlayStyle={{ zIndex: 100 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                <input
                    // autoFocus
                    placeholder={placeholder || t('choice') || ""}
                    ref={inputRef}
                    onBlur={onBlurChange}
                    onChange={(e) => {
                        onChangeEnterKeyword(e.target.value)
                    }}
                    className={`focus:outline-none bg-transparent 
                    focus:border-blue-300 text-gray-900 text-md
                    border-b
                    h-6 w-[220px] hover:none`}
                    onFocus={() => {
                        // setActiveDropdonw(true);
                    }}
                />
            </Dropdown>
        </div >
    );
})

