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
export const SelectCompanyContainer = observer(({ name, placeholder, onSelect, onBlur, onChangeKeyword }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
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
            console.log("CALL API GET LIST COMPANY DEFINE:")
            if (res.Status) {
                await setData(res.Data.data);
                console.log("DATA:", data)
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
        return <div className="w-[800px] h-[358px] z-[999999] flex rounded-b flex-col justify-between overflow-y-auto max-h-[358px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            <div>
                {data.map((item, index) =>
                    // <div
                    //     
                    //     key={index} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                    //     <span className="line-clamp-1">{item.name}</span>
                    // </div>
                    <div key={item.id} onClick={() => onSelectItem(item)} className="flex flex-col gap-[4px] p-[10px] text-[14px] leading-[16px] font-[400] border-b hover:bg-[#F5F5F5] border-[#EEEEEE] cursor-pointer">
                        <div className="font-[500] text-[#141414] ">{item.name} - {item.tax_code}</div>
                        <div className="text-[#757575] flex items-center gap-[4px]">
                            <IconBase icon="location-outline" color={"#757575"} size={"16px"} />
                            <span className="text-lmd text-left">{item.address}</span>
                        </div>
                        <div className="text-[#757575] flex items-center gap-[4px]">
                            <IconBase icon="profile-outline" color={"#757575"} size={"16px"} />
                            <span className="text-lmd text-left">{`Đại diện: ${item.representative} `}</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="flex flex-row items-center justify-center pt-2.5 pb-3 text-lxs text-[#757575]">
                Dữ liệu được tổng hợp bởi cục Đăng ký thông tin quốc gia về doanh nghiệp
            </div>
        </div>
    }

    return (
        <div className="relative w-full flex-col flex">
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
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-gray-500 text-md
                    border-b
                    h-6 w-full hover:none`}
                    onFocus={() => {
                        // setActiveDropdonw(true);
                    }}
                />
            </Dropdown>
        </div >
    );
})

