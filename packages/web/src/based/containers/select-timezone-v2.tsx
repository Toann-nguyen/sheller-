import { Dropdown } from "antd";
import { IProduct, SystemAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import * as moment1 from "moment-timezone";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
interface IProps {
    onSelect?: (item: any) => void;
    onBlur?: () => void;
    placeholder?: string;
    value?: string;
}
export const SelectTimeZoneV2 = observer(({ value, placeholder, onSelect, onBlur }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [dataTimeZone, setDataTimeZone] = useState<any[]>([])

    function convertTimezoneName(name) {
        // Tách phần cuối cùng của tên múi giờ, ví dụ: "Ho_Chi_Minh" sẽ trở thành "Hồ Chí Minh"
        const cityName = name.split('/').pop().replace('_', ' ');
        // Chỉnh sửa phần đầu của tên múi giờ, ví dụ: "Asia" trở thành "Châu Á"
        const continentName = name.split('/')[0].replace('_', ' ');
        return `${cityName.replace("_", " ")}, ${continentName}`;
    }

    const getTimeZone = async () => {
        let res = await SystemAPI.getTimeZone({ page: 1, page_size: 1000 });
        if (res.Status) {
            let newData = res.Data.data.map((item: any) => {
                // Lấy thông tin múi giờ của Asia/Ho_Chi_Minh
                const timezone = moment1.tz(item.name).format('z'); // Lấy tên múi giờ
                const utcOffset = moment1.tz(item.name).utcOffset();
                // Chuyển đổi UTC offset từ phút sang giờ và phút
                const utcOffsetHours = Math.floor(Math.abs(utcOffset) / 60); // Lấy số giờ
                const utcOffsetMinutesRemainder = Math.abs(utcOffset) % 60; // Lấy số phút còn lại

                // Xác định dấu của UTC offset
                const sign = utcOffset >= 0 ? "+" : "-";

                // Tạo chuỗi UTC offset chuẩn
                const utcOffsetStandard = `${sign}${utcOffsetHours.toString().padStart(2, '0')}:${utcOffsetMinutesRemainder.toString().padStart(2, '0')}`;
                const cityName = convertTimezoneName(item.name);
                return {
                    key: item.id,
                    // label: utcOffsetStandard + " " + timezone,
                    name: item.name,
                    utcOffset: utcOffsetStandard,
                    timezone: timezone,
                    label: utcOffsetStandard + " " + cityName,
                }
            })
            setDataTimeZone(newData.sort((a, b) => {
                // So sánh theo UTC offset
                if (a.utcOffset !== b.utcOffset) {
                    return a.utcOffset.localeCompare(b.utcOffset);
                }
                // Nếu UTC offset giống nhau, so sánh theo tên múi giờ
                return a.timezone.localeCompare(b.timezone);
            }));
        }
    }

    useEffect(() => {
        getTimeZone();
    }, [])

    // useEffect(() => {
    //     setTimeout(() => {
    //         inputRef.current.focus();
    //     }, 300)
    // }, [])

    const onChangeEnterKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            inputRef.current.value = "";
            setKeyword("");
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item: IProduct) => {
        setActiveDropdonw(false);
        onSelect && onSelect(item);
        inputRef.current.value = "";
        setKeyword("");
    }

    const renderDropdown = () => {
        return <div className=" z-[999999] w-[350px] flex rounded-b flex-col overflow-y-auto h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {dataTimeZone.filter(x => x.label.includes(keyword)).map((item, index) =>
                <div
                    onClick={() => onSelectItem(item)}
                    key={index} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                    <span className="line-clamp-1">{item.label}</span>
                </div>
            )}
            {dataTimeZone.filter(x => x.label.includes(keyword)).length === 0 &&
                <div className="w-full h-full flex justify-center items-center text-gray-500">
                    <span>{t("data_not_found")}</span>
                </div>
            }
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
                {value && !isActiveDropdonw ?
                    <span>{dataTimeZone.find(x => x.name === value)?.label || placeholder}</span>
                    :
                    <input
                        autoFocus
                        placeholder={placeholder || t('choice') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeEnterKeyword(e.target.value)
                        }}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-gray-900 text-md
                    border-b
                    h-6 w-full hover:none`}
                        onFocus={() => {
                            // setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>
        </div >
    );
})

