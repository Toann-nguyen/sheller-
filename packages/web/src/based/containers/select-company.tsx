import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { CompanyModel } from "core-model";
import { ListCompanylProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    onSelect?: (item: any) => void;
    onBlur?: () => void;
    placeholder?: string;
    onChangeKeyword?: (value: string) => void;
    name?: string;
}

export const SelectCompanyContainer = observer(({ name, placeholder, onSelect, onBlur, onChangeKeyword }: IProps) => {
    const [t, i18n, ready] = useTranslation('common');
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [debouncedKeyword, setDebouncedKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false);
    const inputRef = useRef<any>();

    const onChangeEnterKeyword = debounce((value) => {
        setDebouncedKeyword(value);
    }, 500);

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveDropdonw(false);
            onBlur && onBlur();
        }, 300);
    };

    const onSelectItem = (item: CompanyModel) => {
        setActiveDropdonw(false);
        setActiveSearch(false);
        onSelect && onSelect(item);
    };

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() =>
                    <SelectCompany
                        keyword={debouncedKeyword}
                        onSelect={onSelectItem} />
                }
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                {true && <div onClick={() => {
                    setActiveDropdonw(true);
                    inputRef.current.focus();
                }}>
                    <input
                        placeholder={placeholder || t('choice') || ""}
                        ref={inputRef}
                        value={name || ""}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword && onChangeKeyword(e.target.value);
                            onChangeEnterKeyword(e.target.value);
                        }}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                        focus:ring-transparent text-gray-900
                        border-b
                        h-6 w-full hover:none text-llg font-medium`}
                        onFocus={() => {
                            // setActiveDropdonw(true);
                        }}
                    />
                </div>
                }
            </Dropdown>
        </div >
    );
});

interface ISelecOrganizationProps {
    onSelect?: (item: CompanyModel) => void;
    keyword?: string;
}

const SelectCompany = observer(({ onSelect, keyword }: ISelecOrganizationProps) => {
    const [t, i18n, ready] = useTranslation('common');

    let provider = useMemo(() => {
        let p = new ListCompanylProvider();
        p.pageSize = 25;
        return p;
    }, []);

    useEffect(() => {
        provider.setFilter({ query: keyword });
        provider.refreshData();
    }, [keyword]);

    const onSelectItem = (item) => {
        onSelect && onSelect(item);
    };

    return <div onClick={(e) => e.stopPropagation()} className="w-[750px] h-[290px] bg-white flex flex-col rounded-b  border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"company-select-scroll"} className="flex flex-col w-full overflow-y-auto">
            {provider.data.length > 0 &&
                <InfiniteScroll
                    dataLength={provider.data.length} //This is important field to render the next data
                    next={() => {
                        provider.fetchMore();
                    }}
                    scrollThreshold={-50}
                    hasMore={provider.hasMore}
                    // refreshFunction={data_provider.refreshData}
                    loader={<div className="w-full items-center justify-center flex">
                        <Spin />
                    </div>}
                    scrollableTarget="company-select-scroll"
                >
                    {provider.data.map((item: CompanyModel, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row hover:bg-gray-100 border-b-[1px] border-gray-100">
                            <div className="flex flex-col min-h-[60px] px-3 py-2 items-start">
                                <span className="text-lg font-medium">{item.name}</span>
                                <div className="flex flex-row items-center space-x-2">
                                    <IconBase
                                        icon="profile-outline"
                                        size={14}
                                        color={Colors.gray[500]}
                                    />
                                    <span className="text-left">{item?.address}, {item.ward}, {item.district}, {item.province}</span>
                                </div>
                            </div>
                        </button>
                    )}
                </InfiniteScroll>
            }
            {provider.isFetchData &&
                <div className={classNames("w-[750px] items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                    <Spin />
                </div>
            }
        </div>
    </div>
});