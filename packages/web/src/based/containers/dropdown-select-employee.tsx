import { Dropdown } from "antd";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "../components/common";

interface IProps {
    disabled?: boolean
    onSelect?: (item: any) => void;
    userId?: string;
    clear?: () => void;
}
export const DropdownSelectEmployee = observer(({ clear, disabled, userId, onSelect }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [t] = useTranslation("common");

    const renderDropdown = () => {
        let users = cacheService.users;
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[300px] flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {users.map((item, index) =>
                <button
                    key={index}
                    onClick={() => {
                        onSelect && onSelect(item)
                        setActiveDropdonw(false);
                    }}
                    className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                    <span className="line-clamp-1">{item.fullname}</span>
                </button>
            )}
        </div>
    }

    const renderUserSelect = () => {
        let user = cacheService.users.find(x => x.id === userId);
        return <button className="text-start font-medium p-1.5 border rounded-sm relative">
            <span>{user?.fullname}</span>
            <button className="absolute -top-2 -right-2"
                onClick={(e) => {
                    clear && clear()
                    e.stopPropagation();
                }}
            >
                <IconBase icon="close" size={16} color={Colors.red[400]} />
            </button>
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
            {userId ?
                <div>
                    {renderUserSelect()}
                </div>
                :
                <button className="text-start font-medium p-1.5 border border-gray-200 rounded-sm">
                    <button>{t("employee")}</button>
                    <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[700]} />
                </button>
            }
        </Dropdown>
    </div>

})