import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { PackageTransportModelExtend, ShippingAPI, ShippingQuoteData, TranportEstimateFee } from '../../../based/servers'
import { ResponseUseCase } from '../../../models'

export class ManagementShippingQuotesContextType {
    dataShippingQuotes!: ShippingQuoteData
    filter?: FilterManagementShippingQuotesType;
    itemUpdate?: any;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    onUpdateQuotingPrice!: (item: PackageTransportModelExtend, feeObejct: TranportEstimateFee) => Promise<ResponseUseCase<any>>;
    onCallQuotingPrice!: () => Promise<ResponseUseCase<any>>;
    isRefreshing?: boolean;
    isActiveInit?: boolean;
}

export class FilterManagementShippingQuotesType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementShippingQuotesContext = React.createContext<ManagementShippingQuotesContextType>(
    {
        onUpdateQuotingPrice: () => new Promise(() => { }),
        onCallQuotingPrice: () => new Promise(() => { }),
        dataShippingQuotes: new ShippingQuoteData(),
        filter: undefined,
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        isActiveInit: undefined
    }
)

export function useManagementShippingQuotesContext(): ManagementShippingQuotesContextType {
    return useContext(ManagementShippingQuotesContext)
}

export const ManagementShippingQuotesProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementShippingQuotesContext()


    return <ManagementShippingQuotesContext.Provider value={data}>
        {children}
    </ManagementShippingQuotesContext.Provider>
})

const useProviderManagementShippingQuotesContext = (): ManagementShippingQuotesContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<any>()
    const [dataShippingQuotes, setDataShippingQuotes] = React.useState<ShippingQuoteData>(new ShippingQuoteData())
    const [filter, setFilter] = React.useState<FilterManagementShippingQuotesType>(new FilterManagementShippingQuotesType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [isActiveInit, setActiveInit] = React.useState<boolean>(false)

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }

    const onInitData = async () => {
        setActiveInit(true);
        setTimeout(() => {
            setActiveInit(false)
        }, 1000)
    }

    const onUpdateQuotingPrice = async (item: PackageTransportModelExtend, feeObejct: TranportEstimateFee): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "package_id": item.id,
            "ship_vendor":
            {
                "fee": feeObejct.total_fee
            }
        }
        let resApi = await ShippingAPI.updateShippingQuote(feeObejct.id, param);
        if (resApi.Status) {
            onInitData()
            res.status = true;
            res.message = resApi.Message;
            return res
        }
        res.message = resApi.Message;
        return res;
    }

    const onCallQuotingPrice = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "packages": dataShippingQuotes.dataPackage.filter(el => el.shipping_partner_selected?.length > 0).map(el => {
                return {
                    "package_id": el.id,
                    "ship_vendors": el.shipping_partner_selected.map(partner => {
                        return {
                            "id": partner.id,
                            "name": partner.name,
                            "code": partner.business_code,
                            "service_type": dataShippingQuotes.service_type,
                            "fee": partner.fee
                        }
                    })
                }
            })
        }

        let resApi = await ShippingAPI.createShippingQuote(param);
        if (resApi.Status) {
            onInitData()
            res.status = true;
            res.message = resApi.Message;
            return res
        }
        res.message = resApi.Message;
        return res;
    }


    return {
        dataShippingQuotes,
        onUpdateQuotingPrice,
        onCallQuotingPrice,
        filter,
        itemUpdate,
        setItemUpdate,
        isCreateOrUpdate,
        setCreateOrUpdate,
        isActiveInit,
        onRefresh,
        isRefreshing,
    }
}
