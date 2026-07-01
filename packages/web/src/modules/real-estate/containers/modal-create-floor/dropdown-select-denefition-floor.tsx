import { Dropdown } from "antd";
import classNames from "classnames";
import { PropDefinitionFloorModel } from "core-model";
import { RealEstateAPI } from "core-server";
import { debounce } from "debounce";
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, Loading } from "web-components";

interface IProps {
    placeholder: string;
    onSelect?: (item: any) => void;
    value?: string;
}


export const DropdownSelectDenefitionFloor = observer(({ placeholder, onSelect, value }: IProps) => {
    const [isActiveDropdown, setActiveDropdown] = useState(false);
    const inputRef = useRef<any>();
    const [keyword, setKeyword] = useState('');

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    return <Dropdown
        overlay={
            <SelectDataContent
                onSelect={(item) => {
                    onSelect && onSelect(item)
                    setActiveDropdown(false)
                }}
                value={value}
            />
        }
        open={isActiveDropdown}
        placement='bottom'
        trigger={['click']}
        onOpenChange={(value) => setActiveDropdown(value)}
    >
        {
            !isActiveDropdown ?
                <div className="w-full flex flex-col gap-0.5 text-md">
                    <div className={classNames("w-full flex items-center gap-3 cursor-pointer group",
                        { 'border-b border-gray-100': !value }
                    )}>
                        <span className={classNames("h-5 w-full", { 'text-gray-400': !value })}>
                            {`${value ? `${value}` : placeholder}`}
                        </span>

                        <button className={classNames("h-5 w-5 flex-none rounded-full hover:bg-gray-50 hover:text-green-500 group-hover:visible", {
                            "invisible": value
                        })}>
                            <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                        </button>
                    </div>
                </div>
                :
                <div className="w-full flex items-center border-b border-gray-100 focus:border-blue-600 text-md">
                    <input className="outline-none w-full "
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
                    <button className="h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500">
                        <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                    </button>
                </div>
        }
    </Dropdown >
})

interface IProps2 {
    onSelect?: (item: any) => void;
    value: any;
}

class DataFetching {
    @observable data: PropDefinitionFloorModel[] = []
    @observable isFetching = false

    constructor() {
        makeObservable(this)
    }
}

const SelectDataContent = observer(({ onSelect, value }: IProps2) => {
    const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
    const [dataFetching, setDataFetching] = useState<DataFetching>(new DataFetching());

    useMemo(async () => {
        let params = {}
        dataFetching.isFetching = true
        await RealEstateAPI.getListPropDefinitionFloors(params).then(rs => {
            if (rs.Status) {
                dataFetching.data = rs?.Data?.data
            }
        }).finally(() => {
            dataFetching.isFetching = false
        })
    }, [])


    const onSelectItem = (value) => {
        console.log(value)
        onSelect && onSelect(value)
    }


    return (
        <div className="w-full max-h-[148px] py-1.5 overflow-y-auto  bg-white shadow-lg shadow-cyan-500/50 border">
            {(dataFetching?.data?.length > 0 && !dataFetching.isFetching) && dataFetching?.data?.map((item, index) =>
                <button
                    onClick={() => onSelectItem(item)}
                    key={index}
                    className={classNames("h-8 w-full flex items-center px-3 text-start hover:bg-gray-50",
                        { "bg-gray-50": value?.id === item?.id }
                    )}>
                    <span className="text-lmd text-gray-700 line-clamp-1">{item?.name}</span>
                </button>
            )}
            {(dataFetching?.data?.length === 0 && !dataFetching.isFetching) &&
                <div className="h-[100px] flex items-center justify-center text-gray-500 ">
                    {t('no_information')}
                </div>
            }
            {dataFetching.isFetching &&
                <div className="h-[100px] flex items-center justify-center text-gray-500 ">
                    <Loading />
                </div>
            }
        </div>
    );
})