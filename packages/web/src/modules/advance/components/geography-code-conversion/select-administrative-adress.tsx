import { Dropdown, Spin } from 'antd';
import classNames from 'classnames';
import { CoreAdministrativeUnitModel } from 'core-model';
import { ListDistrictAdministrativeProvider, ListProvincesAdministrativeProvider, ListWardAdministrativesProvider } from 'core-modules';
import { debounce } from 'debounce';
import { observer } from 'mobx-react';
import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';

interface IProps {
    type: 'city' | 'district' | 'wards';
    value?: string;
    disable?: boolean;
    onSelect?: (item: CoreAdministrativeUnitModel) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    excludeIds?: number[];
    label?: string;
    disabled?: boolean;
}
export const SelectAdress = observer(({ excludeIds, type, onSelect, disabled, value }: IProps) => {
    const [t] = useTranslation('common', { keyPrefix: "select_address" })
    const [tCommon] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [data, setData] = useState<CoreAdministrativeUnitModel[]>([])
    const inputRef = useRef<any>();
    let provider = useMemo(() => {
        switch (type) {
            case 'city': {
                let p = new ListProvincesAdministrativeProvider();
                return p;
            }
            case 'district': {
                let p = new ListDistrictAdministrativeProvider();
                return p;
            }
            case 'wards': {
                let p = new ListWardAdministrativesProvider();
                return p;
            }
        }
    }, []);

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter(
                {
                    pageSize: 100
                })
            provider.refreshData()
        }
    }, [isActiveDropdonw])

    useEffect(() => {
        provider.setFilter(
            {
                pageSize: 100,
                query: keyword ? keyword : "",
            })
        provider.refreshData()
    }, [keyword])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

    useEffect(() => {
        if (isActiveSearch) {
            setActiveSearch(isActiveSearch);
            setActiveDropdonw(true);
        }
    }, [isActiveSearch])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            setKeyword("")
        }, 300)
    }

    const onSelectItem = (item: any) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let dataTemp = provider.data;
        if (excludeIds)
            dataTemp = dataTemp.filter(x => !excludeIds?.includes(x.id!))
        return <div className=" z-[999999] w-[402px] flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50 relative"
        >
            <div className="overflow-y-auto overflow-x-hidden h-[calc(100%-38px)] w-full">
                {dataTemp.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index} className="text-ellipsis items-center border-b-[1px] overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                        <div className="flex flex-row space-x-1">
                            <span>{item?.name}</span>
                        </div>
                    </button>
                )}
                {dataTemp.length == 0 && provider.isFetchData &&
                    <div className="flex flex-col items-center justify-center w-[402px] h-[300px]">
                        <Spin />
                    </div>
                }
                {dataTemp.length == 0 && !provider.isFetchData &&
                    <div className="flex flex-col items-center justify-center w-[402px] h-[300px]">
                        <span>{tCommon("data_not_found")}</span>
                    </div>
                }
            </div>
        </div>
    }


    let placeholder;
    if (type === "city") {
        placeholder = t("select_city")
    }
    if (type === "district") {
        placeholder = t("select_district")
    }
    if (type === "wards") {
        placeholder = t("select_ward")
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                    if (value) setActiveSearch(true)
                }}
            >
                {(!isActiveSearch) ? (
                    <div className="w-full">
                        {value ?
                            <button className='flex flex-row w-full items-center justify-between space-x-1 border-b-[1px] border-gray-100'

                            >
                                <span>{value}</span>
                                <IconBase icon='arrowdown' size={'16px'} />
                            </button>
                            :
                            <button className='flex flex-row w-full items-center justify-between space-x-1 border-b-[1px] border-gray-100'
                                onClick={() => {
                                    setActiveSearch(true);
                                }}
                            >
                                <span className={classNames("text-gray-400")}>{placeholder}</span>
                                <IconBase icon='arrowdown' size={'16px'} />
                            </button>
                        }
                    </div>
                )
                    :
                    <div onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current.focus();
                        }, 300)
                    }}>
                        <input
                            autoFocus
                            placeholder={placeholder || t('choice') || ""}
                            ref={inputRef}
                            onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md
                            border-b-[1px] border-blue-600 w-full hover:none`}
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        />
                    </div>

                }
            </Dropdown >
        </div >
    );
});
