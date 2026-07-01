import { Dropdown } from "antd";
import { getColorFromId } from "core-common";
import { IUser } from "core-model";
import { useMyTasksContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";
interface IProps {
    onSelect?: (item: IUser) => void;
    onBlur?: () => void;
    excludeIds?: number[];
    label?: string;
    id?: number;
    disabled?: boolean;
    item?: IUser;
    children?: React.ReactNode;
    onlyAvatar?: boolean;
}
export const SelectUserSupportContainer = observer(({ excludeIds, children, onlyAvatar, onSelect, onBlur, id, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const { config } = useMyTasksContext();

    let users = config?.usersSupport || [];


    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item: IUser) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let usersTemp = users;
        if (excludeIds)
            usersTemp = users.filter(x => !excludeIds?.includes(x.id!))
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {usersTemp.filter(x => x.fullname?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim())).map((item, index) =>
                <button
                    onClick={() => {
                        onSelectItem(item)
                        setActiveDropdonw(false)
                    }}
                    key={index + Math.random()} className="text-ellipsis border-b items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-2">
                    {item?.avatar_image_id ?
                        <ImageView id={item?.avatar_image_id} className="w-[40px] h-[40px] object-cover rounded-full" />
                        :
                        <div style={{ backgroundColor: getColorFromId(item.id!) }}
                            className="w-[40px] h-[40px] rounded-full text-white flex justify-center items-center">
                            <span className="text-[28px]">{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                        </div>
                    }
                    <div className="flex flex-col items-start">
                        <span className="font-medium">{item.fullname}</span>
                        <span className="text-lxs">{item.username}</span>
                    </div>
                </button>
            )}
        </div >
    }

    return (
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
                children
            )
                :
                onlyAvatar ?
                    children
                    :
                    <input
                        autoFocus
                        placeholder={t('choice') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                        className={`focus:outline-none bg-transparent text-black text-md
                    border-b-[1px] w-full hover:none border-blue-600`}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
            }
        </Dropdown>
    );
})



