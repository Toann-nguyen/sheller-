import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { ContractsModel } from "core-model";
import { CompanyDetailQuotePriceContextType, ListCompanyQuotePriceProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
interface IProps {
    data?: any;
    open?: boolean;
    setOpen?: (value: boolean) => void;
    value?: ContractsModel;
    onBlur?: () => void;
    company_id?: number
    context: any
}
export const DropdownListQuotePriceCompany = observer(({ onBlur, value, open, setOpen, company_id, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const { data } = useContext(context) as CompanyDetailQuotePriceContextType;

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setKeyword("")
            onBlur && onBlur()
        }, 300)
    }

    return <Dropdown
        dropdownRender={()=>
            <SelectQuotePrice
                keyword={keyword}
                company_id={company_id}
                context={context}
                setOpen={setOpen}
            />
        }
        open={open}
        placement='bottom'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => {
            setOpen!(value)
        }}
        className="m-3 "
    >
        <div>
            {!open && (data?.length > 0) && <button className="flex flex-row items-center space-x-1">
                <IconBase icon="add-outline" size={'16px'} color={Colors.blue[400]} />
                <span className="text-md text-blue-400">{t('add')}</span>
            </button>}
            {open && <div className={classNames("flex flex-row items-center w-[800px]",
                { "border-b-[1px] border-gray-100": !open },
                { "border-b-[1px] border-blue-600": open },
            )}>
                {open && value ?
                    <input
                        value={value.contract_number}
                        placeholder={"Nhập mã hợp đồng"}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                       focus:ring-transparent text-black text-md
                       h-6 w-full hover:none`}
                    />
                    :
                    <div className="w-full "
                        onClick={(e) => {
                            e.stopPropagation()
                            inputRef.current.focus()
                        }}
                    >
                        <input
                            placeholder={"Nhập mã hợp đồng"}
                            ref={inputRef}
                            onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
                        />
                    </div>}
            </div>}
        </div>
    </Dropdown >
})

interface ICustomerProps {
    keyword?: string;
    company_id?: number
    context: any
    setOpen?: (value: boolean) => void
}
const SelectQuotePrice = observer(({ keyword, company_id, context, setOpen }: ICustomerProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const { data, onCreateQuotePriceCompany, onRefresh } = useContext(context) as CompanyDetailQuotePriceContextType;

    let provider = useMemo(() => {
        let p = new ListCompanyQuotePriceProvider();
        p.setFilter({
            idCompany: company_id,
            get_by_contact_point: 1
        })
        p.pageSize = 6;
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData()
    }, [data?.length])

    useEffect(() => {
        provider.setFilter({
            ...provider.filter,
            idCompany: company_id,
            get_by_contact_point: 1,
            query: keyword,
        })
        provider.refreshData()
    }, [keyword])

    const handleCreate = async (idContract) => {
        showLoading()
        setOpen!(false)
        const resApi = await onCreateQuotePriceCompany!(idContract)
        if (resApi.status) {
            await onRefresh()
            await provider.refreshData();
            Toast(t('quote_added_successfully'), 'success')
        } else {
            Toast(t('quote_added_failed'), 'error')
        }
        hideLoading()
    }

    return (
        <div className="w-[800px] h-[402px] ml-1 flex-col flex bg-white space-x-1 shadow-lg shadow-cyan-500/50  border">
            <div id={"scrollableSelectAssignCustomer"} className=" z-20 w-full flex rounded-b flex-col overflow-y-auto "
            >
                {provider.data.length > 0 &&
                    <InfiniteScroll
                        dataLength={provider.data.length}
                        next={() => {
                            provider.fetchMore()
                        }}
                        scrollThreshold={-50}
                        hasMore={provider.hasMore}
                        // refreshFunction={data_provider.refreshData}
                        loader={null}
                        scrollableTarget="scrollableSelectAssignCustomer"
                    >
                        {provider.data.map((item, index) =>
                            <div key={item.id} onClick={() => handleCreate!(item.id)} className="flex flex-col gap-1 p-3  border-b hover:bg-[#F5F5F5] border-[#EEEEEE] cursor-pointer">
                                <div className="text-gray-900 text-llg font-medium">#{item?.name}</div>

                                <div className="flex flex-row items-center">
                                    <div className="text-[#757575] flex items-center gap-1 w-[170px]">
                                        <IconBase icon="clock-outline" color={"#757575"} size={"16px"} />
                                        <span className="text-lmd text-left">{`${t('create_at')}: ${moment(item?.created_at).format("DD/HH/YYYY")} `}</span>
                                    </div>
                                    <div className="text-[#757575] flex items-center gap-1">
                                        <IconBase icon="profile-outline" color={"#757575"} size={"16px"} />
                                        <span className="text-lmd text-left">{`${t('user_at')}: ${item?.created_by_name} `}</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="text-[#757575] flex items-center gap-1 ">
                                        <IconBase icon="stamp-outline" color={Colors.gray[700]} size={"16px"} />
                                        <span className="text-lmd text-left">{`${t('validity')}: ${item?.start_date ? moment(item?.start_date).format('DD/MM/YYYY') : t('no_data')} ${t('to')} ${item?.end_date ? moment(item?.end_date).format('DD/MM/YYYY') : t('no_data')} `}</span>
                                    </div>
                                    <span className="text-lxs text-gray-500">{t('value')}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="text-[#757575] flex items-center gap-1 ">
                                        <IconBase icon="profile-outline" color={Colors.gray[700]} size={"16px"} />
                                        <span className="text-lmd text-left">{`${t('customer')}: ${item?.customer_data?.fullname}`}</span>
                                    </div>
                                    <span className="text-llg text-gray-900 font-medium">{currencyFormat(Number(item?.total_amount))}</span>
                                </div>
                            </div>
                        )}
                    </InfiniteScroll>
                }
                {provider.isFetchData &&
                    <div className={classNames("w-full items-center justify-center flex ", { "h-[402px]": provider.data.length === 0 })}>
                        <Spin />
                    </div>
                }
                {!provider.isFetchData && provider.data.length === 0 &&
                    <div className={classNames("w-full items-center justify-center flex text-lmd text-gray-500", { "h-[402px]": provider.data.length === 0 })}>
                        {t('no_quote_price')}
                    </div>
                }
            </div>
        </div >
    );
})

