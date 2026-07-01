import { Dropdown } from "antd";
import { IPOS } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "../components/common";
import { ImageView } from "../components/custom";

interface IProps {
    disabled?: boolean
    posId?: number
    label?: string
    onSelect?: (item: IPOS) => void;
    clear?: () => void;
}
export const DropdownSelectPos = observer(({ clear, disabled, posId, onSelect, label }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const { cacheStore } = useCoreStores()
    const [t] = useTranslation("common");
    const data = useMemo(() => {
        return cacheStore.listPOSAddress
    }, [])

    const renderDropdown = () => {
        let pos = data
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[600px] h-[288px] flex rounded-b flex-col overflow-y-auto bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {pos.length > 0 && pos.map((item, index) =>
                <button
                    key={index}
                    onClick={() => {
                        onSelect && onSelect(item)
                        setActiveDropdonw(false);
                    }}
                    className="w-full h-[72px] flex flex-row px-3 py-2 space-x-2 hover:bg-gray-100 border-b border-gray-100"
                >
                    {item.image_ids && item.image_ids?.length > 0 ?
                        <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                            <ImageView id={item.image_ids[0]} className="h-[34px] aspect-[16/9]" />
                        </div>
                        :
                        <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                            <IconBase size={'32px'} icon='storehouse-outline' color={Colors.gray[500]} />
                        </div>
                    }
                    <div className='w-full flex flex-col items-start'>
                        <span className="text-lmd font-medium mb-1">{item.name}</span>
                        <span className="text-lmd text-left">{item.address} {item.ward} {item.district} {item.province}</span>
                    </div>
                </button>
            )}
            {/* {pos.length == 0 && isFetchData &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <Spin />
                </div>
            } */}
            {pos.length == 0 &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    }

    const renderposelect = () => {
        let pos = data.find(x => x.id == posId);
        return <button className="text-start font-medium px-3 py-2 border rounded-sm relative">
            <span>{pos?.name}</span>
            <span className="cursor-pointer absolute -top-2 -right-2"
                onClick={(e) => {
                    clear && clear()
                    e.stopPropagation();
                }}
            >
                <IconBase icon="close" size={16} color={Colors.red[400]} />
            </span>
        </button>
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
            {posId ?
                <div>
                    {renderposelect()}
                </div>
                :
                <button className='space-x-1 flex flex-row items-center border border-gray-100 px-3 py-2'>
                    <span className="text-lmd">{t(label || "all")}</span>
                    <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[700]} />
                </button>
            }
        </Dropdown>
    </div>

})