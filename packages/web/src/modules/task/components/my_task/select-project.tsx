import { Dropdown } from "antd";
import { TaskProjectModel } from "core-model";
import { useCoreStores } from "core-store";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
interface IProps {
    onSelect?: (item: TaskProjectModel) => void;
    onBlur?: () => void;
    label?: string;
    id?: number;
    disabled?: boolean;
    item?: TaskProjectModel;
    children?: React.ReactNode;
}
export const SelectProjectContainer = observer(({ children, onSelect, onBlur, id, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const { cacheStore } = useCoreStores()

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

    const onSelectItem = (item: TaskProjectModel) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let projects = JSON.parse(JSON.stringify(cacheStore.listProject));
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {projects.filter(x => x.name?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim())).map((item, index) =>
                <button
                    onClick={() => onSelectItem(item)}
                    key={index + Math.random()} className="text-ellipsis border-b items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-2">
                    <div className="w-2 h-2 rounded-[2px] flex-none"
                        style={{ backgroundColor: item?.color }}
                    />
                    <span className="font-medium">{item.name}</span>
                </button>
            )}
        </div >
    }

    return (
        <div className="relative w-full flex-col flex">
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
            </Dropdown >
        </div >
    );
})



