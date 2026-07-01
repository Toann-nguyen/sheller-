import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { ProjectRealEstateModel } from "core-model";
import { CreateProjectRealEstateProvider, ListProjectRealEstateProvider } from "core-modules";
import { MODAL_TYPE_PROJECT_PROPERTY } from "core-server";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { IconBase } from "web-components";
import { ModalAddQuickProjectProperty } from "./modal-add-quick-project-property/modal-add-quick-project-property";
interface IProps {
    onSelect?: (item: ProjectRealEstateModel, type: MODAL_TYPE_PROJECT_PROPERTY) => void;
    data?: any;
    isFirstSearch?: boolean;
    showButtonAdd?: boolean;
    value?: ProjectRealEstateModel;
    onBlur?: () => void;
    placeholder: string;
    context?: any;
    key?: number;
    type: MODAL_TYPE_PROJECT_PROPERTY;
    exclude_ids?: number[];
    isCreate?: boolean;
}



export const DropdownSelectProjectPropertyCreate = observer(({ onSelect, value, placeholder, isFirstSearch, data, key, type, showButtonAdd, exclude_ids, isCreate = true }: IProps) => {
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

    return <Dropdown
        overlay={
            <SelectProjectPropertyCreate
                onSelect={(item) => {
                    onSelect && onSelect(item, type)
                    setActiveDropdown(false)
                }}
                setActiveDropdown={setActiveDropdown}
                keyword={keyword}
                key={key}
                type={type}
                exclude_ids={exclude_ids}
                isActiveDropdown={isActiveDropdown}
                isCreate={isCreate}
            />
        }
        open={isActiveDropdown}
        placement='bottom'
        trigger={['click']}
        onOpenChange={(value) => setActiveDropdown(value)}
        overlayClassName="overflow-hidden max-w-[600px]"
    >
        {
            !isActiveDropdown ?
                <div className="h-5 w-full flex flex-col gap-0.5 text-lmd">
                    {showButtonAdd ?
                        <div className="h-5 flex items-start gap-2 group">
                            <div className="invisible group-hover:visible">
                                <button className="flex items-center gap-1 text-blue-400 outline-none text-lmd">
                                    <IconBase icon="add-outline" size={12} color="currentColor" />
                                    <span>{t('add')}</span>
                                </button>
                            </div>
                        </div>
                        :
                        <div className={classNames("w-full flex items-center gap-3 cursor-pointer group",
                            { 'border-b border-gray-100': !value }
                        )}>
                            <span className={classNames("w-full", { 'text-gray-500': !value })}>
                                {`${value ? `${value?.name}` : placeholder}`}
                            </span>

                            <button className={classNames("h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500 group-hover:visible", {
                                "invisible": value
                            })}>
                                <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                            </button>
                        </div>
                    }
                </div>
                :
                <div className="w-full flex items-center border-b border-gray-100 focus:border-blue-600 text-md">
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
                    <button className="h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500">
                        <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                    </button>
                </div>
        }
    </Dropdown >
})

interface IProps2 {
    onSelect?: (item: ProjectRealEstateModel) => void;
    setActiveDropdown: (value: boolean) => void;
    keyword?: string;
    isCreate: boolean;
    key?: number;
    type: MODAL_TYPE_PROJECT_PROPERTY;
    exclude_ids?: number[];
    isActiveDropdown?: boolean;
}
const SelectProjectPropertyCreate = observer(({ onSelect, setActiveDropdown, keyword, isCreate, key, type, exclude_ids, isActiveDropdown }: IProps2) => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })
    const [isOpenModalAdd, setOpenModalAdd] = useState(false)

    const providerMap: Record<MODAL_TYPE_PROJECT_PROPERTY, any> = {
        [MODAL_TYPE_PROJECT_PROPERTY.PROJECT]: ListProjectRealEstateProvider,
        [MODAL_TYPE_PROJECT_PROPERTY.PROPERTY]: ListProjectRealEstateProvider, // Hiện tại lấy ra cùng 1 provider
    };

    // Hàm xử lý logic
    function getProvider(type: MODAL_TYPE_PROJECT_PROPERTY) {
        // Kiểm tra xem loại có tồn tại trong ánh xạ không
        const ProviderClass = providerMap[type];

        if (ProviderClass) {
            const result = new ProviderClass();
            result.setFilter({
                sort: "-created_at",
            });
            result.pageSize = 6;
            return result;
        }

        // Trường hợp không tìm thấy provider cho type
        throw new Error(`Không tìm thấy provider cho type: ${type}`);
    }

    let provider = useMemo(() => {
        console.log('keyword', keyword)
        const provider = getProvider(type);
        return provider;
    }, [type])

    useEffect(() => {
        provider.refreshData();
    }, [type])


    useEffect(() => {
        if (provider) {
            provider.setFilter({
                ...provider.filter,
                query: keyword,
                exclude_ids: exclude_ids,
            });
            provider.refreshData();  // Đảm bảo gọi refreshData sau khi thay đổi filter
        }
    }, [keyword, exclude_ids, provider]);

    // useMemo(async () => {
    //     await provider.refreshData()
    //     provider.data = provider.data.filter(x => !exclude_ids?.includes(x.id))
    // }, [exclude_ids?.length])


    const onSelectItem = (item: any) => {
        onSelect && onSelect(item)
    }

    const renderLabelEmpty = () => {
        switch (type) {
            case MODAL_TYPE_PROJECT_PROPERTY.PROJECT:
                return t('no_project_found')
            case MODAL_TYPE_PROJECT_PROPERTY.PROPERTY:
                return t('no_property_found')
            default:
                return t('no_data')
        }
    }

    const renderLabelAdd = () => {
        switch (type) {
            case MODAL_TYPE_PROJECT_PROPERTY.PROJECT:
                return t('add_project')
            case MODAL_TYPE_PROJECT_PROPERTY.PROPERTY:
                return t('add_property')
            default:
                return t('add_new')
        }
    }

    return (
        <div className="w-full h-[336px] bg-white shadow-lg shadow-cyan-500/50 border">
            <div className="w-full h-full flex-col flex space-x-1 py-1.5">
                <div id={`scrollableSelectProjectPropertyCreates${key}`} className="z-20 w-full h-full flex rounded-b flex-col overflow-y-auto border-b border-gray-100"
                >
                    {provider?.data?.length > 0 &&
                        <InfiniteScroll
                            dataLength={provider.data.length}
                            next={() => {
                                provider.fetchMore()
                            }}
                            scrollThreshold={-50}
                            hasMore={provider.hasMore}
                            // refreshFunction={provider.refreshData}
                            loader={null}
                            scrollableTarget={`scrollableSelectProjectPropertyCreates${key}`}
                        >
                            {provider.data.map((item: ProjectRealEstateModel, index) =>
                                <button
                                    onClick={() => onSelectItem(item)}
                                    key={index} className="h-auto w-full flex flex-col gap-1 border-b border-gray-100 p-3 text-start hover:bg-gray-50">
                                    <span className="text-lmd text-gray-700 line-clamp-1 font-medium uppercase">{`(${item?.code}) ${item?.name}`}</span>
                                    <span className="text-lmd text-gray-500 line-clamp-2">{item?.province ? `${item?.address} ${item?.ward}, ${item?.district}, ${item?.province}` : t('no_information_address')}</span>
                                </button>
                            )}
                        </InfiniteScroll>
                    }
                    {provider?.isFetchData &&
                        <div className={classNames("w-full items-center justify-center flex ", { "h-[336px]": provider.data.length === 0 })}>
                            <Spin />
                        </div>
                    }
                    {!provider.isFetchData && provider.data?.length === 0 &&
                        <div className={classNames("w-full items-center justify-center flex flex-col h-[336px] gap-1")}>
                            <span className="text-lmd text-gray-500">{renderLabelEmpty()}</span>
                        </div>
                    }
                </div>
                <div className="h-[40px] flex-none flex items-center justify-center">
                    <div
                        onClick={() => {
                            setActiveDropdown(false)
                            setOpenModalAdd(true)
                        }}
                        className="flex items-center gap-2 text-lmd text-blue-400 cursor-pointer"
                    >
                        <IconBase icon="add-outline" size={16} color="currentColor" />
                        <span>{renderLabelAdd()}</span>
                    </div>
                </div>
            </div >
            {isCreate && <CreateProjectRealEstateProvider>
                <ModalAddQuickProjectProperty
                    isOpenModal={isOpenModalAdd}
                    setOpenModal={setOpenModalAdd}
                    type={type}
                />
            </CreateProjectRealEstateProvider>}
        </div>

    );
})
