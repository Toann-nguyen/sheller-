import { Dropdown } from "antd";
import { IProvinceShipping } from "core-model";
import { SystemAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";

interface IProps {
    disabled?: boolean
    province?: IProvinceShipping
    onSelect: (province) => void
}
export const FilterOrderByProvince = observer(({ disabled, onSelect, province }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [t, i18n, ready] = useTranslation('warehouse-process-order', { keyPrefix: 'list' });
    const [data, setData] = useState<IProvinceShipping[]>([])
    const [keyword, setKeyword] = useState("")
    const [isCheck, setIsCheck] = useState(false)

    useMemo(async () => {
        let res = await SystemAPI.provinces()
        if (res.Status) {
            setData(res.Data.data)
        }
    }, [])


    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (item) => {
        onSelect(item)
    }

    useEffect(() => {
        !province && setIsCheck(false)
        province && setIsCheck(true)
    }, [province])

    const renderDropdown = () => {
        let provinces: IProvinceShipping[] = []

        provinces = data.filter(x => x.name?.toLocaleLowerCase()?.includes(keyword?.toLocaleLowerCase().trim()))

        return (
            <div className=" z-[999999] w-[264px] h-[336px] flex rounded-b flex-col bg-white border text-lmd text-gray-700
            shadow-lg shadow-cyan-500/50"
            >
                <div className="flex flex-row w-full px-3 py-2">
                    <input
                        className="w-full h-7 border border-gray-100 px-2 py-1 outline-none text-lmd placeholder-gray-500"
                        placeholder={t("search_province") || ""}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                    />
                </div>
                <div className="h-8 flex items-center bg-gray-50 px-3 py-2">
                    {t("select_all_acord_province")}:
                </div>
                <div className="flex flex-col h-full overflow-y-auto">
                    {provinces.length > 0 && provinces.map((item, index) =>
                        <button
                            key={index}
                            onClick={() => {
                                setActiveDropdonw(false);
                                onSelectItem(item)
                            }}
                            className="w-full h-[32px] flex flex-row items-center px-3 py-2 space-x-2 hover:bg-gray-50"
                        >
                            <span className="">{item.name}</span>
                        </button>
                    )}
                    {provinces.length == 0 &&
                        <div className="flex flex-col items-center justify-center w-full h-full">
                            <span>{t("data_not_found")}</span>
                        </div>
                    }
                </div>
            </div>
        )
    }

    return <div className="relative  flex-col flex text-start">
        <Dropdown
            disabled={disabled}
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomRight'
            trigger={['click']}
            dropdownRender={() => renderDropdown()}
            open={isActiveDropdonw}
            onOpenChange={(value) => {
                setActiveDropdonw(value)
            }}
        >
            <div className='hover:bg-gray-200 flex flex-row items-center cursor-pointer border-r border-gray-200 pr-2'>
                <CheckBox
                    checked={isCheck}
                    onChange={(_, e) => {
                        e.stopPropagation()
                        setIsCheck(false)
                        onSelect(undefined)
                    }}
                    size="md"
                />
                <IconBase size={16} icon='arrowdown' />
            </div>
        </Dropdown>
    </div>

})
