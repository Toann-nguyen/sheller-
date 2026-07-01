import moment from 'moment';
import * as React from 'react';
import { CARE_FOR_TYPE, ContactAPI, CustomerAPI, IProduct } from '../../../based/servers';
import { CustomerModel, LevelExtendModel, ResponseUseCase, TrackerModel } from '../../../models';
import { ListHistoryCustomerProvider } from '../provider/list-history-customer-provider';
import { CustomerUsecase, UpdateCustomerUseCase } from '../usecase/customer-usecase';

export class CustomerDetailContextType {
    detail?: CustomerModel;
    setDetail!: (value: CustomerModel) => void;
    getDetail!: (id: string) => void;
    phoneContactDefault?: string;
    setPhoneContactDetail!: (value: string) => void;
    trackers?: TrackerModel[];
    setTrackers!: (value: TrackerModel[]) => void;
    asignTrackerToCustomer!: (trackerIds: number[]) => Promise<ResponseUseCase<any>>;
    resetTrackerToCustomer!: (trackerId: number) => Promise<ResponseUseCase<any>>;
    pauseTrackerToCustomer!: (trackerId: number) => Promise<ResponseUseCase<any>>;
    continueTracker!: (trackerId: number) => Promise<ResponseUseCase<any>>;
    changeTracker!: (param: {
        from_tracker_id: number,
        to_tracker_id: number
    }) => Promise<ResponseUseCase<any>>;
    stopTracker!: (trackerId: number) => Promise<ResponseUseCase<any>>;
    loadingTracker?: boolean;
    levels?: LevelExtendModel;
    setLevels!: (value: LevelExtendModel) => void;
    getDataLevel!: (detail: any) => void;
    onUpdateLevelContact!: (detail: any, index?: number) => Promise<ResponseUseCase<any>>;
    loadingLevel?: boolean;
    loading?: boolean;
    onUpdateProductContact!: (item: IProduct) => void;
    activeIndex?: "1" | "2" | "3" | "4" | "5";
    setActiveIndex!: (value: "1" | "2" | "3" | "4" | "5") => void;
    providerHistory?: ListHistoryCustomerProvider
    onUpdateContact!: (value) => Promise<any>;
    onUpdateLevelCustomer!: (level_id: number) => Promise<ResponseUseCase<any>>;
    listTimeLine?: any[]
    loadingHistory?: boolean;
    setLoadingHistory!: (value: boolean) => void;
};

export const CustomerDetailContext = React.createContext<CustomerDetailContextType>({
    detail: undefined,
    setDetail: (value: CustomerModel) => { throw "" },
    getDetail: (id: string) => { },
    phoneContactDefault: undefined,
    setPhoneContactDetail: (value: string) => { },
    trackers: undefined,
    setTrackers: (value: TrackerModel[]) => { },
    asignTrackerToCustomer: (trackerIds: number[]) => new Promise<ResponseUseCase<any>>(() => { }),
    resetTrackerToCustomer: (trackerId: number) => new Promise<ResponseUseCase<any>>(() => { }),
    pauseTrackerToCustomer: (trackerId: number) => new Promise<ResponseUseCase<any>>(() => { }),
    continueTracker: (trackerId: number) => new Promise<ResponseUseCase<any>>(() => { }),
    changeTracker: (param: {
        from_tracker_id: number,
        to_tracker_id: number
    }) => new Promise<ResponseUseCase<any>>(() => { }),
    stopTracker: (trackerId: number) => new Promise<ResponseUseCase<any>>(() => { }),
    loadingTracker: false,
    levels: undefined,
    setLevels: (value: LevelExtendModel) => { },
    getDataLevel: (detail: any) => { },
    onUpdateLevelContact: (detail: any, index?: number) => new Promise<ResponseUseCase<any>>(() => { }),
    loadingLevel: false,
    loading: false,
    onUpdateProductContact: (item: IProduct) => { },
    activeIndex: undefined,
    setActiveIndex: (value) => { },
    providerHistory: undefined,
    onUpdateContact: (value) => new Promise<ResponseUseCase<any>>(() => { }),
    onUpdateLevelCustomer: (level_id: number) => new Promise<ResponseUseCase<any>>(() => { }),
    listTimeLine: undefined,
    loadingHistory: false,
    setLoadingHistory: (value: boolean) => { }
});

export function useCustomerDetailContext(): CustomerDetailContextType {
    return React.useContext(CustomerDetailContext)
}

interface IProviderProps {
    children: React.ReactChild
    id: string;
}

export const CustomerDetailProvider = ({ children, id }: IProviderProps) => {
    const context = useCustomerDetailContext()
    const [detail, setDetail] = React.useState<CustomerModel>();
    const [phoneContactDefault, setPhoneContactDetail] = React.useState<string>();
    const [loading, setLoading] = React.useState<boolean>(false);
    const [trackers, setTrackers] = React.useState<TrackerModel[]>([]);
    const [loadingTracker, setLoadingTracker] = React.useState<boolean>(false);
    const [activeIndex, setActiveIndex] = React.useState<"1" | "2" | "3" | "4" | '5'>("3");
    const [listTimeLine, setListTimeLine] = React.useState<any[]>([]);
    const [loadingHistory, setLoadingHistory] = React.useState<boolean>(false);

    React.useEffect(() => {
        if (id)
            getDetail()
    }, [id])

    React.useEffect(() => {
        if (detail?.id) {
            getTrackerToCustomer()
        }
    }, [detail])

    React.useEffect(() => {
        if (id) {
            getListTimeLine()
        }
    }, [id, loadingHistory])

    const onUpdateLevelCustomer = async (level_id?: number): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc
        const resCheck = await CustomerAPI.updateLevelCustomer(detail?.id, { level_id: level_id });
        if (resCheck.Status) {
            await getTrackerToCustomer();
            resUc.status = true
            resUc.message = resCheck.Message
            resUc.data = resCheck.Data.data
        }
        resUc.message = resCheck.Message
        return resUc
    }

    const getDetail = async () => {
        setLoading(true)
        let uc = new CustomerUsecase();
        let res = await uc.process(id);
        if (res.Status) {
            setDetail(res.Data.data);
            let detailContact = { ...new CustomerModel(), ...res.Data.data };
            if (!detailContact?.email_list || detailContact.email_list?.length == 0) {
                if (detailContact.email) {
                    detailContact.email_list = [detailContact.email!]
                }
            }
            if (!detailContact?.phone_list || detailContact.phone_list?.length == 0) {
                if (detailContact.phone_number) {
                    detailContact.phone_list = [detailContact.phone_number!]
                }
            }
            detailContact!.phone_default = detailContact.phone_number
            detailContact!.email_default = detailContact.email
            setDetail(detailContact);
            if (res.Data.data?.phone_number) {
                setPhoneContactDetail(res.Data.data.phone_number)
            } else if (res.Data.data?.phone_number2) {
                setPhoneContactDetail(res.Data.data.phone_number2)
            } else if (res.Data.data?.phone_number3) {
                setPhoneContactDetail(res.Data.data.phone_number3)
            }
        }
        setLoading(false)
    };

    const getTrackerToCustomer = React.useCallback(async () => {
        if (detail?.id) {
            setLoadingTracker(true)
            let resApi = await CustomerAPI.listTrackerOfCustomer(detail?.id)
            if (resApi.Status) {
                let tracker = resApi.Data.data.sort((a, b) => a.sort_order - b.sort_order)
                setTrackers(tracker)
            }
            setLoadingTracker(false)
        }
    }, [detail])

    const asignTrackerToCustomer = async (trackerIds: number[]): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc
        const resCheck = await CustomerAPI.asignTrackerToCustomer(detail?.id, { tracker_ids: trackerIds });
        if (resCheck.Status) {
            await getTrackerToCustomer();
            resUc.status = true
            resUc.message = resCheck.Message
            resUc.data = resCheck.Data.data
        }
        resUc.message = resCheck.Message
        return resUc
    }

    const resetTrackerToCustomer = async (trackerId?: number): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc
        const resCheck = await CustomerAPI.resetTrackerSet(detail?.id, { tracker_id: trackerId });
        if (resCheck.Status) {
            await getTrackerToCustomer();
            resUc.status = true
            resUc.message = resCheck.Message
            resUc.data = resCheck.Data.data
        }
        resUc.message = resCheck.Message
        return resUc
    }

    const pauseTrackerToCustomer = async (trackerId?: number): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc
        const resCheck = await CustomerAPI.pasuseTracker(detail?.id, { tracker_id: trackerId });
        if (resCheck.Status) {
            await getTrackerToCustomer();
            resUc.status = true
            resUc.message = resCheck.Message
            resUc.data = resCheck.Data.data
        }
        resUc.message = resCheck.Message
        return resUc
    }
    const stopTracker = async (trackerId?: number): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc
        const resCheck = await CustomerAPI.stopTracker(detail?.id, { tracker_id: trackerId });
        if (resCheck.Status) {
            await getTrackerToCustomer();
            resUc.status = true
            resUc.message = resCheck.Message
            resUc.data = resCheck.Data.data
        }
        resUc.message = resCheck.Message
        return resUc
    }
    const continueTracker = async (trackerId?: number): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc
        const resCheck = await CustomerAPI.continueTracker(detail?.id, { tracker_id: trackerId });
        if (resCheck.Status) {
            await getTrackerToCustomer();
            resUc.status = true
            resUc.message = resCheck.Message
            resUc.data = resCheck.Data.data
        }
        resUc.message = resCheck.Message
        return resUc
    }

    const changeTracker = async (param: {
        from_tracker_id: number,
        to_tracker_id: number
    }): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        let paramToCall = {
            "from_tracker_id": param.from_tracker_id,
            "to_tracker_id": param.to_tracker_id
        }

        if (!detail?.id) return resUc
        const resCheck = await CustomerAPI.replaceTracker(detail?.id, paramToCall);
        if (resCheck.Status) {
            await getTrackerToCustomer();
            resUc.status = true
            resUc.message = resCheck.Message
            resUc.data = resCheck.Data.data
        }
        resUc.message = resCheck.Message
        return resUc
    }




    const onUpdateContact = async (param) => {
        const uc = new UpdateCustomerUseCase({ ...detail, ...param });
        let res = await uc.process()
        return res;
    }

    let providerHistory = React.useMemo(() => {
        let p = new ListHistoryCustomerProvider();
        p.setFilter({ object_id: id, month: moment().month() + 1, year: moment().year(), care_for_type: CARE_FOR_TYPE.CUSTOMER, created_at: 'DESC', idTypeFilter: 0 })
        return p;
    }, [id])

    const getListTimeLine = async () => {
        let listTimeLine: any[] = []
        let params = {
            object_id: id,
            care_for_type: CARE_FOR_TYPE.CUSTOMER
        }
        const res = await ContactAPI.listTimeLine(params)
        if (res.Status) {
            listTimeLine = res.Data.data
        }
        setListTimeLine(listTimeLine)
    }

    return <CustomerDetailContext.Provider value={{
        ...context, detail, setDetail, getDetail,
        phoneContactDefault, setPhoneContactDetail,
        asignTrackerToCustomer,
        trackers,
        setTrackers,
        resetTrackerToCustomer,
        stopTracker,
        pauseTrackerToCustomer,
        continueTracker,
        changeTracker,
        loadingTracker,
        loading,
        activeIndex,
        onUpdateLevelCustomer,
        setActiveIndex,
        providerHistory,
        onUpdateContact,
        listTimeLine,
        loadingHistory,
        setLoadingHistory
    }}>

        {children}
    </CustomerDetailContext.Provider>
}



