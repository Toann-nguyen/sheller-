import { Dropdown } from "antd";
import { getColorFromId, getLastName } from "core-common";
import { IUser } from "core-model";
import { cacheService } from "core-service";
import { useCoreStores } from "core-store";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";
interface IProps {
    onSelect?: (item: IUser) => void;
    disabledButtonAdd?: boolean;
    excludeIds?: number[]
}
export const SelectUserChat = observer(({ excludeIds, onSelect, }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(true);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const { sessionStore } = useCoreStores();

    useEffect(() => {
        setTimeout(() => {
            inputRef.current.focus();
        }, 300)
    }, [])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (item: IUser) => {
        onSelect && onSelect(item)
        setTimeout(() => {
            setActiveDropdonw(false)
        }, 200)
    }

    const renderDropdown = () => {
        let users = cacheService.users.filter(x => x.id !== sessionStore.profile?.id);
        if (excludeIds)
            users = users.filter(x => !excludeIds?.includes(x.id!))
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[350px] flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {users.filter(x => x.fullname?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim())).map((item, index) =>
                <div
                    onClick={() => onSelectItem(item)}
                    key={index} className="cursor-pointer text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row p-3 hover:bg-gray-100 space-x-1.5">
                    {item.avatar_image_id ?
                        <ImageView id={item.avatar_image_id} className="w-[40px] h-[40px] flex-none rounded-full" />
                        :
                        <div style={{ backgroundColor: getColorFromId(item.id!) }}
                            className="w-[40px] h-[40px] rounded-full text-white flex-none flex justify-center items-center">
                            <span className="font-medium text-[28px]">{getLastName(item.fullname).charAt(0).toLocaleUpperCase()}</span>
                        </div>
                    }
                    <div className="flex flex-col">
                        <span className="line-clamp-1 text-llg font-medium">{item.fullname}</span>
                        <span className="line-clamp-1 text-gray-500">{item.username}</span>
                    </div>
                </div>
            )}
        </div>
    }

    return (
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomRight'
            trigger={['click']}
            dropdownRender={() => renderDropdown()}
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            <input
                autoFocus
                ref={inputRef}
                onChange={(e) => {
                    onChangeKeyword(e.target.value)
                }}
                placeholder={t('select_user')!}
                className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md w-60 hover:none`}
                onBlur={() => {
                    setTimeout(() => {
                        setActiveDropdonw(false)
                    }, 200)
                }}
            />
        </Dropdown>
    );
})

