import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { CONTRACTS_TYPE, ContractsModel } from "core-model";
import { CompanyDetailContractContextType, ListCompanyContractProvider } from "core-modules";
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
export const DropdownListContractCompany = observer(({ onBlur, value, open, setOpen, company_id, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const { data } = useContext(context) as CompanyDetailContractContextType;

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
            <SelectContract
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
const SelectContract = observer(({ keyword, company_id, context, setOpen }: ICustomerProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const { data, onCreateContractCompany, onRefresh } = useContext(context) as CompanyDetailContractContextType;

    const dataContractType = [
        {
            id: CONTRACTS_TYPE.ALL,
            name: t("all"),
        },
        {
            id: CONTRACTS_TYPE.BUY,
            name: t("buy"),
        },
        {
            id: CONTRACTS_TYPE.SELL,
            name: t("sell"),
        },
        {
            id: CONTRACTS_TYPE.RULE,
            name: t("rule"),
        },
        {
            id: CONTRACTS_TYPE.OTHER,
            name: t("other"),
        },
        {
            id: CONTRACTS_TYPE.ADDENDUM,
            name: t("appendix"),
        },
    ]
    let provider = useMemo(() => {
        let p = new ListCompanyContractProvider();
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
        const resApi = await onCreateContractCompany!(idContract)
        if (resApi.status) {
            await onRefresh()
            await provider.refreshData();
            Toast(t('contract_added_successfully'), 'success')
        } else {
            Toast(t('contract_added_failed'), 'error')
        }
        hideLoading()
    }

    return (
        <div className="w-[800px] min-h-[402px] ml-1 flex-col flex bg-white space-x-1 shadow-lg shadow-cyan-500/50  border">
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
                            <div key={item.id} onClick={() => handleCreate!(item.id)} className="flex flex-col gap-1 p-3 border-b hover:bg-gray-50 border-gray-100 cursor-pointer">
                                <div className="font-[500] text-llg text-gray-900 ">#{item?.contract_number} - Công ty cổ phần Nam Dược {item?.tax_code ? (item?.tax_code) : ''}</div>
                                <div className="text-gray-700 flex items-center gap-1">
                                    <IconBase icon="location-outline" color={Colors.gray[700]} size={"16px"} />
                                    <span className="text-lmd text-left">{t('address')}: {item?.contract_customer_serialized_data?.address}</span>
                                </div>
                                <div className="flex flex-row items-center">
                                    <div className="text-gray-700 flex items-center gap-1 w-[200px]">
                                        <IconBase icon="clock-outline" color={Colors.gray[700]} size={"16px"} />
                                        <span className="text-lmd text-left">{`${t('create_at')}: ${moment(item?.created_at).format("DD/HH/YYYY")} `}</span>
                                    </div>
                                    <div className="text-gray-700 flex items-center gap-1">
                                        <IconBase icon="profile-outline" color={Colors.gray[700]} size={"16px"} />
                                        <span className="text-lmd text-left">{`${t('user_at')}: ${item?.created_by_name} `}</span>
                                    </div>
                                </div>
                                <div className="flex flex-row items-center">
                                    <div className="text-gray-700 flex items-center gap-1 w-[200px]">
                                        <IconBase icon="clock-outline" color={Colors.gray[700]} size={"16px"} />
                                        <span className="text-lmd text-left">{`${t('create_sign')}: ${item?.create_sign} `}</span>
                                    </div>
                                    <div className="text-gray-700 flex items-center gap-1">
                                        <IconBase icon="stamp-outline" color={Colors.gray[700]} size={"16px"} />
                                        <span className="text-lmd text-left">{item?.start_date ? moment(item?.start_date).format('DD/MM/YYYY') : t('no_data')} {t('to')} {item?.end_date ? moment(item?.end_date).format('DD/MM/YYYY') : t('no_data')}</span>
                                    </div>
                                </div>
                                <div className="flex flex-row items-center justify-between">
                                    <div className="text-gray-700 flex items-center gap-1 ">
                                        <IconBase icon="pricing-outline" color={Colors.gray[700]} size={"16px"} />
                                        <span className="text-lmd text-left">{`${t('value')}: ${currencyFormat(Number(item?.contract_value))} ${CURRENCY_MONEY.VND} `}</span>
                                    </div>
                                    <div className="flex items-start ml-4">
                                        <div className="w-0 h-0 border-t-[20px] border-t-transparent border-r-[8px] border-r-blue-100"></div>
                                        <div className="h-5 min-w-[80px] flex items-center justify-center gap-1 bg-blue-100 p-1 text-blue-600 flex-none">
                                            <span className="text-lmd">{dataContractType.find(it => it.id === Number(item?.contract_type))?.name}</span>
                                        </div>
                                        <div className="w-0 h-0 border-b-[20px] border-b-transparent border-l-[8px] border-l-blue-100"></div>
                                    </div>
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
                        {t('no_contract')}
                    </div>
                }
            </div>
        </div >
    );
})

