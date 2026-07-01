import { Dropdown } from "antd";
import classNames from "classnames";
import { dataProjectRelatedUnits } from "core-assets";
import { SpendingPlanModel } from "core-model";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: any) => void;
    data?: any;
    isFirstSearch?: boolean;
    value?: any;
    onBlur?: () => void;
    placeholder: string;
    context?: any;
}

export const DropdownSelectProjectCompanySponsor = observer(({ onSelect, value, placeholder, isFirstSearch, data }: IProps) => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })
    const [isActiveDropdown, setActiveDropdown] = useState(false);
    const inputRef = useRef<any>();
    const [keyword, setKeyword] = useState('');

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)


    useEffect(() => {
        if (isActiveDropdown && inputRef.current) {
            inputRef.current.focus();
            setKeyword('')
        }
    }, [isActiveDropdown]);

    const onBlurChange = () => {
        setTimeout(() => {
            setKeyword('')
        }, 300)
    }

    const renderLabelById = (id: number) => {
        return dataProjectRelatedUnits.find(it => it.id === value)?.label
    }

    return <Dropdown
        overlay={
            <SelectProjectCompanySponsor
                onSelect={(item) => {
                    onSelect && onSelect(item)
                    setActiveDropdown(false)
                }}
                keyword={keyword}
                placeholder={placeholder}
            />
        }
        open={isActiveDropdown}
        placement='bottom'
        trigger={['click']}
        onOpenChange={(value) => setActiveDropdown(value)}
    >
        {
            !isActiveDropdown ?
                <div className="w-full flex-none flex flex-col gap-0.5 text-lmd">
                    <div className={classNames("w-full flex items-center gap-3 cursor-pointer group",
                        { 'border-b border-gray-100': !value }
                    )}>
                        <span className={classNames("w-full", { 'text-gray-500': !value })}>
                            {`${value ? t(renderLabelById(Number(value)) || '') : placeholder}`}
                        </span>

                        <button className={classNames("w-5 h-5 rounded-full hover:bg-gray-50 hover:text-green-500 group-hover:visible", {
                            "invisible": value
                        })}>
                            <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                        </button>
                    </div>
                </div>
                :
                <div className="w-full flex-none flex items-center border-b border-gray-100 focus:border-blue-600 text-lmd">
                    <input className="outline-none w-full placeholder:text-gray-500"
                        placeholder={placeholder}
                        ref={inputRef}
                        onBeforeInput={() => {
                            setActiveDropdown(true);
                        }}
                        onChange={(e) => {
                            // setActiveDropdown(true);
                            onChangeKeyword(e.target.value)
                        }}
                    />
                    <button className="w-5 h-5 rounded-full hover:bg-gray-50 hover:text-green-500">
                        <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                    </button>
                </div>
        }
    </Dropdown >
})

interface IProps2 {
    onSelect?: (item: SpendingPlanModel) => void;
    keyword?: string;
    placeholder?: string
}
const SelectProjectCompanySponsor = observer(({ onSelect, keyword, placeholder }: IProps2) => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })

    const onSelectItem = (item: any) => {
        onSelect && onSelect(item)
    }

    return (
        <div className="w-full flex-none h-[172px] py-1.5 bg-white shadow-lg shadow-cyan-500/50 border">
            <div id={`${placeholder}`} className="z-20 w-full h-full flex rounded-b flex-col overflow-y-auto"
            >
                {
                    dataProjectRelatedUnits.map((item, index) =>
                        <div
                            onClick={() => onSelectItem(item)}
                            className="h-8 px-3 py-2 flex items-center hover:bg-gray-50 cursor-pointer">
                            {t(item?.label)}
                        </div>
                    )
                }

            </div>
        </div>

    );
})
