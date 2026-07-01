import { Dropdown } from "antd";
import { ROLE } from "core-assets";
import { IUser } from "core-model";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "../components/common";

interface IProps {
    disabled?: boolean
    onSelect?: (item: IUser) => void;
    userId?: number;
    label?: string
    roles?: ROLE[]
    clear?: () => void;
}
export const DropdownSelectEmployeeDetailInfor = observer(({ clear, disabled, userId, onSelect, roles, label }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [t] = useTranslation("common");
    // const [data, setData] = useState<IUser[]>([])
    let data = cacheService.users

    // useMemo(async () => {
    //     if (isActiveDropdonw) {
    //         onFetchData(true)
    //         let res = await UserAPI.getUser({
    //             is_active: 1,
    //             is_get_all: 1,
    //             role_ids: "3,2",
    //             include: "roles"
    //         });
    //         setTimeout(() => {
    //             onFetchData(false)
    //         }, 1000)
    //         if (res.Status) {
    //             setData(res.Data.data);
    //         }
    //     }
    // }, [isActiveDropdonw])

    const renderDropdown = () => {
        let users = data
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[600px] h-[288px] flex rounded-b flex-col overflow-y-auto bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {users.length > 0 && users.map((item, index) =>
                <button
                    key={index}
                    onClick={() => {
                        onSelect && onSelect(item)
                        setActiveDropdonw(false);
                    }}
                    className="w-full h-[72px] flex flex-row justify-between px-3 py-2 hover:bg-gray-100 border-b border-gray-100">
                    <div className="flex flex-row space-x-2">
                        <div className='w-[52px] h-[52px] rounded-full bg-gray-50 border border-gray-200 flex flex-row justify-center items-center'>
                            {item.avatar ?
                                <img className=' object-cover w-full h-full rounded-full' src={item.avatar} />
                                :
                                <IconBase icon="profile-outline" size={23} />
                            }
                        </div>
                        <div className='flex flex-col items-start'>
                            <span className="text-lmd font-medium mb-1">{item.username}</span>
                            <div className="w-full flex flex-row items-start space-x-2">
                                <IconBase icon="call-outline" size={14} />
                                <span className="text-lmd">{item.phone_number}</span>
                            </div>
                            <div className="w-full flex flex-row items-start space-x-2">
                                <IconBase icon="mail-outline" size={14} />
                                <span className="text-lmd">{item.email}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col h-full items-center justify-center">
                        {item.roles &&
                            <span className="text-lmd font-medium">{item.roles[0]?.name}</span>
                        }
                    </div>
                </button>
            )}
            {/* {users.length == 0 && isFetchData &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <Spin />
                </div>
            } */}
            {users.length == 0 &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    }

    const renderUserSelect = () => {
        let user = data.find(x => x.id == userId);
        return <button className="text-start font-medium px-3 py-2 border rounded-sm relative">
            <span>{user?.username}</span>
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
                <button className="text-start font-medium px-3 py-2 space-x-1 border border-gray-100 rounded-sm">
                    <button>{t(label || "employee")}</button>
                    <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[700]} />
                </button>
            }
        </Dropdown>
    </div>

})