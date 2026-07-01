import { Dropdown } from "antd";
import { LeadLevelSetModel } from "core-model";
import { AddvanceSettingAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "../assets/colors";
import { IconBase } from "../components/common";

interface IProps {
    disabled?: boolean
    levelSetId?: number
    placeholder?: string
    exclude?: number[]
    onSelect?: (item: LeadLevelSetModel) => void;
    clear?: () => void;
    template: "add" | "select"
}
export const DropdownSelectLevelSet = observer(({ clear, disabled, levelSetId, onSelect, placeholder, template, exclude }: IProps,) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [data, setData] = useState<LeadLevelSetModel[]>([])
    const [t] = useTranslation("common");

    useMemo(async () => {
        let resApi = await AddvanceSettingAPI.getListLevelSet({
            page_size: 100,
            is_active: 1
        })
        if (resApi.Status) {
            setData(resApi.Data.data)
        }
    }, [])


    const renderDropdown = () => {
        let levelSet = data
        if (exclude) {
            levelSet = data.filter(x => !exclude.includes(x.id!))
        }
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[240px] h-[288px] flex rounded-b flex-col overflow-y-auto bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {levelSet.length > 0 && levelSet.map((item, index) =>
                <button
                    key={index}
                    onClick={() => {
                        onSelect && onSelect(item)
                        setActiveDropdonw(false);
                    }}
                    className="w-full text-start font-medium flex flex-row px-3 py-2 space-x-2 hover:bg-gray-100 border-b border-gray-100"
                >
                    {item.name}
                </button>
            )}
            {levelSet.length == 0 &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    }

    return <div className="relative  flex-col flex text-start"
        onClick={(e) => e.stopPropagation()}
    >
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
            <div>
                {template == "add" && <div>
                    <button className="flex flex-row space-x-1 items-center">
                        <IconBase
                            icon="add-outline"
                            size={14}
                            color={Colors.blue[300]}
                        />
                        <span className="text-blue-300 text-lmd">{t("add")}</span>
                    </button>
                </div>}
                {template == "select" &&
                    <div>
                        {levelSetId ?
                            <div className="space-x-2">
                                <span className="text-lmd">
                                    {data.find(x => x.id == levelSetId)?.name}
                                </span>
                                <IconBase
                                    icon="arrowdown"
                                    size={14}
                                />
                            </div>
                            :
                            <div className="border-b w-[200px] border-gray-500 flex justify-between items-center text-lmd">
                                <span className="text-gray-300">{placeholder || t("choice")}</span>
                                <IconBase
                                    icon="arrowdown"
                                    size={14}
                                />
                            </div>
                        }
                    </div>
                }
            </div>

        </Dropdown>
    </div>

})