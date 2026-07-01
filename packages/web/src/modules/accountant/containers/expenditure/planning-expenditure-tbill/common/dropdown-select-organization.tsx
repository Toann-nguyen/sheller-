import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { BENEFICIARY_GROUP_TYPE, BENEFICIARY_TYPE, CompanyModel } from "core-model";
import { ListCompanylProvider } from "core-modules";
import { RecieverInformation } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    onSelect?: (item: RecieverInformation) => void
    value?: RecieverInformation
}
interface ISelecOrganizationProps {
    onSelect?: (item: CompanyModel, type: BENEFICIARY_TYPE) => void;
    keyword?: string;
}

export const DropdownSelectOrganization = observer(({ value, onSelect }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'expenditure_bill' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isShowDropDown, setShowDropdown] = useState(true);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>()
    const divRef = useRef<HTMLDivElement>(null)
    const [data, setData] = useState<RecieverInformation>(new RecieverInformation())

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const mappingCompanyToReceiver = (item: CompanyModel, type) => {
        let newReceiver = new RecieverInformation()
        newReceiver.receiver_id = item.id
        newReceiver.receiver_name = item.name ? item.name : ""
        newReceiver.company = item
        newReceiver.receiver_type = type
        newReceiver.subject_group = BENEFICIARY_GROUP_TYPE.ORGANIZATION
        onSelect && onSelect(newReceiver)
    }

    const onSelectSubject = async (item, type) => {
        setShowDropdown(false)
        mappingCompanyToReceiver(item, type)
    }

    useEffect(() => {
        if (value?.company.id) {
            setData(value)
            setShowDropdown(false)
        }
    }, [value])

    const onSelectItem = async (item: CompanyModel, type: BENEFICIARY_TYPE) => {
        await onSelectSubject(item, type)
        setActiveDropdonw(false);
    }

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col w-full">
        {isShowDropDown && <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={() =>
                <SelectCompany
                    keyword={keyword}
                    onSelect={onSelectItem} />
            }
            open={isActiveDropdonw}
            onOpenChange={(value) => {
                if (!value) {
                    setKeyword(undefined)
                }
                setActiveDropdonw(value)
            }}
        >
            {isActiveDropdonw ?
                <div
                    onClick={(e) => {
                        setActiveDropdonw(true)
                        e.stopPropagation()
                    }}
                    className="border-b-[1px] w-[400px] border-blue-500 flex flex-row items-center space-x-2">
                    <IconBase icon="search-outline" size={16} />
                    <input
                        autoFocus
                        placeholder={t('choose')!}
                        ref={inputRef}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value);
                            e.stopPropagation();
                        }}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
                    />
                </div>
                :
                <button className=" rounded px-[44px] w-[280px] h-[120px] flex flex-row items-center justify-center gap-2 py-[2px] border border-dashed border-gray-200">
                    <IconBase icon="addcontact-outline" size={"40px"} color={Colors.gray[500]} />
                    <span className="font-medium text-llg">{t("select_beneficiary")}</span>
                </button>
            }
        </Dropdown>}

        {data.company.id &&
            <div className="flex flex-col gap-2 text-lmd w-[600px]">
                <div className="flex flex-row bg-gray-50 py-2.5 px-3 space-x-3">
                    <div className="flex-1 flex flex-col space-y-1.5">
                        <span className="font-medium">{data.company.name ? data.company.name : ""}</span>
                        {
                            data.company?.address && <div className="flex flex-row text-gray-700 items-start gap-2">
                                <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
                                <span>{data.company?.address}, {data.company.ward}, {data.company.district}, {data.company.province}</span>
                            </div>
                        }
                        <div className="flex flex-row gap-10">
                            {data.company.phone_number && <div className="flex flex-row items-center gap-2">
                                <IconBase icon="call-outline" size={16} color={Colors.gray[700]} />
                                <span>{data.company?.phone_number}</span>
                            </div>}
                            {data.company.email && <div className="flex flex-row items-center gap-2">
                                <IconBase icon="mail-outline" size={16} color={Colors.gray[700]} />
                                <span>{data.company.email}</span>
                            </div>}
                        </div>
                        {/* {
                            data.company?.money_account && <div className="flex flex-row text-gray-700 items-center gap-2">
                                <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
                                <span>{t("account_number")}: {data.company?.money_account}</span>
                            </div>
                        } */}
                    </div>
                    <div className="flex-none">
                        <button
                            onClick={() => {
                                setActiveDropdonw(true)
                                setShowDropdown(true)
                            }}
                            className="text-lmd font-medium text-blue-400"
                        >{t("change")}</button>
                    </div>
                </div>
                <div className="flex flex-row items-center gap-7">
                    <div className="gap-2 flex flex-row items-center">
                        <span className="">{t("representative")}: </span>
                        <span className="font-medium">{data.company.representative}</span>
                    </div>
                    <div className="gap-2 flex flex-row items-center">
                        <span className="">{t("ocupation")}: </span>
                        <span className="">{data.company.position}</span>
                    </div>
                </div>
                <div className="gap-2 flex flex-row items-start">
                    <span className="flex-none">{t("address")}: </span>
                    <span>{data.company?.address}, {data.company.ward}, {data.company.district}, {data.company.province}</span>
                </div>
            </div>
        }
    </div>
})

const SelectCompany = observer(({ onSelect, keyword }: ISelecOrganizationProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListCompanylProvider();
        p.setFilter({
            status: 3,
        })
        p.pageSize = 5
        return p;
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item) => {
        onSelect && onSelect(item, BENEFICIARY_TYPE.BUSINESS)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[750px] h-[290px] bg-white flex flex-col rounded-b  border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"company-select-scroll"} className="flex flex-col w-full overflow-y-auto">
            {provider.data.length > 0 &&
                <InfiniteScroll
                    dataLength={provider.data.length} //This is important field to render the next data
                    next={() => {
                        provider.fetchMore()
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
})