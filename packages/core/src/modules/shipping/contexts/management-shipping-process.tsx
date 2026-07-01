import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { DataListBillOfLadingImPortFromExcell, PackageTransportModelExtend, ShippingAPI, ShippingProcessData } from '../../../based/servers'
import { ResponseUseCase } from '../../../models'


export class ManagementShippingProcessContextType {
    dataShippingProcess!: ShippingProcessData
    filter?: FilterManagementShippingProcessType;
    itemUpdate?: any;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    updateSingleBillOfLading!: (bill) => Promise<ResponseUseCase<any>>;
    uploadMutipleBillOfLlading!: (bills) => Promise<ResponseUseCase<any>>;
    onUpdateTransportShippingFee!: (bill) => Promise<ResponseUseCase<any>>;
    onUpDatePackageTrackingStatus!: (bill) => Promise<ResponseUseCase<any>>;
    onUpdatePackageShipVendor!: (bill) => Promise<ResponseUseCase<any>>;
    onCancelTransport!: (bill) => Promise<ResponseUseCase<any>>;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementShippingProcessType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementShippingProcessContext = React.createContext<ManagementShippingProcessContextType>(
    {
        dataShippingProcess: new ShippingProcessData(),
        filter: undefined,
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        uploadMutipleBillOfLlading: (bills) => new Promise(() => { }),
        updateSingleBillOfLading: (bill) => new Promise(() => { }),
        onUpdateTransportShippingFee: (bill) => new Promise(() => { }),
        onUpDatePackageTrackingStatus: (bill) => new Promise(() => { }),
        onUpdatePackageShipVendor: (bill) => new Promise(() => { }),
        onCancelTransport: (bill) => new Promise(() => { }),
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementShippingProcessContext(): ManagementShippingProcessContextType {
    return useContext(ManagementShippingProcessContext)
}

export const ManagementShippingProcessProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementShippingProcessContext()


    return <ManagementShippingProcessContext.Provider value={data}>
        {children}
    </ManagementShippingProcessContext.Provider>
})

const useProviderManagementShippingProcessContext = (): ManagementShippingProcessContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<any>()
    const [dataShippingProcess, setDataShippingProcess] = React.useState<ShippingProcessData>(new ShippingProcessData())
    const [filter, setFilter] = React.useState<FilterManagementShippingProcessType>(new FilterManagementShippingProcessType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }
    const updateSingleBillOfLading = async (bill: PackageTransportModelExtend) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            tracking_codes: [
                {
                    "order_code": bill.order_info?.code,
                    "package_code": bill.package_code,
                    "tracking_code": bill.transport_code,
                }
            ]
        }
        let resApi = await ShippingAPI.updateTrackingCode(param)
        if (resApi.Status) {
            res.message = resApi.Message
            res.status = true
        }
        res.message = resApi.Message
        return res
    }
    const uploadMutipleBillOfLlading = async (bills: DataListBillOfLadingImPortFromExcell[]) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            tracking_codes: bills.map(el => {
                return {
                    "order_code": el.orderCode,
                    "package_code": el.packageCode,
                    "tracking_code": el.transportCode,
                }
            })
        }
        let resApi = await ShippingAPI.updateTrackingCode(param)
        if (resApi.Status) {
            res.message = resApi.Message
            res.status = true
        }
        res.message = resApi.Message
        return res
    }
    const onUpdateTransportShippingFee = async (bill: PackageTransportModelExtend) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            "original_status": bill.status,
            "fee": bill.new_fee
        }
        let resApi = await ShippingAPI.updateTransportFee(bill.id, param)
        if (resApi.Status) {
            res.message = resApi.Message
            res.status = true
        }
        res.message = resApi.Message
        return res
    }
    const onUpDatePackageTrackingStatus = async (bill: PackageTransportModelExtend) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            "original_status": bill.status?.toString(),
            "status": bill.new_status
        }
        let resApi = await ShippingAPI.updateTransportStatus(bill.id, param)
        if (resApi.Status) {
            res.message = resApi.Message
            res.status = true
        }
        res.message = resApi.Message
        return res
    }
    const onUpdatePackageShipVendor = async (bill: PackageTransportModelExtend) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            "original_status": bill.status,
            "ship_vendor_code": bill.new_ship_vendor?.business_code,
            "fee": bill?.new_ship_vendor?.shipping_fee,
            "tracking_code": bill?.new_ship_vendor?.transport_code
        }
        let resApi = await ShippingAPI.updateTransportShipVendor(bill.id, param)
        if (resApi.Status) {
            res.message = resApi.Message
            res.status = true
        }
        res.message = resApi.Message
        return res
    }
    const onCancelTransport = async (bill: PackageTransportModelExtend) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await ShippingAPI.cancelPackageIsTracking(bill.id)
        if (resApi.Status) {
            res.message = resApi.Message
            res.status = true
        }
        res.message = resApi.Message
        return res
    }


    return {
        dataShippingProcess,
        updateSingleBillOfLading: updateSingleBillOfLading,
        uploadMutipleBillOfLlading: uploadMutipleBillOfLlading,
        onUpdateTransportShippingFee: onUpdateTransportShippingFee,
        onUpDatePackageTrackingStatus: onUpDatePackageTrackingStatus,
        onUpdatePackageShipVendor: onUpdatePackageShipVendor,
        onCancelTransport: onCancelTransport,
        filter,
        itemUpdate,
        setItemUpdate,
        isCreateOrUpdate,
        setCreateOrUpdate,
        onRefresh,
        isRefreshing,
    }
}
