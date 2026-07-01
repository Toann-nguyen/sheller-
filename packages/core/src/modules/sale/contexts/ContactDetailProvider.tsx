import moment from 'moment';
import * as React from 'react';
import { CARE_FOR_TYPE, ContactAPI, CustomerAPI, IProduct } from '../../../based/servers';
import { ContactModel, CustomerModel, LeadLevelSetModel, LeadLevelStatus, ResponseUseCase, TrackerModel } from '../../../models';
import { CustomerUsecase, UpdateCustomerUseCase } from '../../customer/usecase/customer-usecase';
import { ListHistorySupportProvider } from '../provider';
import { ContactUseCase, UpdateContactUseCase } from '../usecase';

export class ContactsDetailContextType {
    detail?: ContactModel & CustomerModel;
    setDetail!: (value: ContactModel & CustomerModel) => void;
    getDetail!: (id: string) => void;
    phoneContactDefault?: string;
    setPhoneContactDetail!: (value: string) => void;
    trackers?: TrackerModel[];
    asignTrackerToLeadAndCustomer!: (trackerIds: number[]) => Promise<ResponseUseCase<any>>;
    resetTrackerTolead!: (trackerId: number) => Promise<ResponseUseCase<any>>;
    pauseTrackerToLead!: (trackerId: number) => Promise<ResponseUseCase<any>>;
    continueTracker!: (trackerId: number) => Promise<ResponseUseCase<any>>;
    changeTracker!: (param: {
        from_tracker_id: number,
        to_tracker_id: number
    }) => Promise<ResponseUseCase<any>>;
    stopTracker!: (trackerId: number) => Promise<ResponseUseCase<any>>;
    loadingTracker?: boolean;
    loading?: boolean;
    onUpdateProductContact!: (item: IProduct) => void;
    activeIndex?: "1" | "2" | "3" | "4" | "5";
    setActiveIndex!: (value: "1" | "2" | "3" | "4" | "5") => void;
    providerHistory?: ListHistorySupportProvider
    onUpdateContact!: (value) => Promise<any>;
    onUpdateLevelContactV2!: (level_id: number) => Promise<ResponseUseCase<any>>;
    loadingHistory?: boolean;
    setLoadingHistory!: (value: boolean) => void;
    type?: "CUSTOMER" | "CONTACT";
    onUpdateLevelCustomer!: (level_id: number) => Promise<ResponseUseCase<any>>;
    asignTrackerToCustomer!: (trackerIds: number[]) => Promise<ResponseUseCase<any>>;
    resetTrackerToCustomer!: (trackerId: number) => Promise<ResponseUseCase<any>>;
    pauseTrackerToCustomer!: (trackerId: number) => Promise<ResponseUseCase<any>>;
    listTimeLine?: any[];
    trackersFormatted?: TrackerModel[];
    onUpdateUserConfigs!: (params) => Promise<any>;
};

export const ContactDetailContext = React.createContext<ContactsDetailContextType>({
    detail: undefined,
    setDetail: (value) => { },
    getDetail: (id: string) => { },
    phoneContactDefault: undefined,
    setPhoneContactDetail: (value: string) => { },
    trackers: undefined,
    asignTrackerToLeadAndCustomer: (trackerIds: number[]) => new Promise<ResponseUseCase<any>>(() => { }),
    resetTrackerTolead: (trackerId: number) => new Promise<ResponseUseCase<any>>(() => { }),
    pauseTrackerToLead: (trackerId: number) => new Promise<ResponseUseCase<any>>(() => { }),
    continueTracker: (trackerId: number) => new Promise<ResponseUseCase<any>>(() => { }),
    changeTracker: (param: {
        from_tracker_id: number,
        to_tracker_id: number
    }) => new Promise<ResponseUseCase<any>>(() => { }),
    stopTracker: (trackerId: number) => new Promise<ResponseUseCase<any>>(() => { }),
    loadingTracker: false,
    loading: false,
    onUpdateProductContact: (item: IProduct) => { },
    activeIndex: undefined,
    setActiveIndex: (value) => { },
    providerHistory: undefined,
    onUpdateContact: (value) => new Promise<ResponseUseCase<any>>(() => { }),
    onUpdateLevelContactV2: (level_id: number) => new Promise<ResponseUseCase<any>>(() => { }),
    type: undefined,
    onUpdateLevelCustomer: (level_id: number) => new Promise<ResponseUseCase<any>>(() => { }),
    asignTrackerToCustomer: (trackerIds: number[]) => new Promise<ResponseUseCase<any>>(() => { }),
    resetTrackerToCustomer: (trackerId: number) => new Promise<ResponseUseCase<any>>(() => { }),
    pauseTrackerToCustomer: (trackerId: number) => new Promise<ResponseUseCase<any>>(() => { }),
    listTimeLine: undefined,
    loadingHistory: false,
    setLoadingHistory: (value: boolean) => { },
    trackersFormatted: [],
    onUpdateUserConfigs: (params) => new Promise<any>(() => { }),
});

export function useContactDetailContext(): ContactsDetailContextType {
    return React.useContext(ContactDetailContext)
}

interface IProviderProps {
    children: React.ReactNode;
    id: string;
    type?: "CUSTOMER" | "CONTACT";
}

export const ContactDetailProvider = ({ children, id, type }: IProviderProps) => {
    const [detail, setDetail] = React.useState<ContactModel & CustomerModel>();
    const [phoneContactDefault, setPhoneContactDetail] = React.useState<string>();
    const [trackers, setTrackers] = React.useState<TrackerModel[]>([]);
    const [loading, setLoading] = React.useState<boolean>(false);
    const [loadingTracker, setLoadingTracker] = React.useState<boolean>(false);
    const [activeIndex, setActiveIndex] = React.useState<"1" | "2" | "3" | "4" | '5'>("2");
    const [listTimeLine, setListTimeLine] = React.useState<any[]>([]);
    const [loadingHistory, setLoadingHistory] = React.useState<boolean>(false);
    const [trackersFormatted, setTrackersFormatted] = React.useState<TrackerModel[]>([]);

    const getContactDetail = async () => {
        setLoading(true)
        let uc = new ContactUseCase();
        let res = await uc.fetchDetailInternal(id);
        if (res.status) {
            let detailContact = { ...new ContactModel(), ...res.data };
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
            if (res.data?.phone_number) {
                setPhoneContactDetail(res.data.phone_number)
            } else if (res.data?.phone_number2) {
                setPhoneContactDetail(res.data.phone_number2)
            } else if (res.data?.phone_number3) {
                setPhoneContactDetail(res.data.phone_number3)
            }
        }
        setLoading(false)
    }

    const getCustomerDetail = async () => {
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
    }

    const getDetail = React.useCallback(async () => {
        if (type === "CONTACT")
            getContactDetail();
        else {
            getCustomerDetail();
        }
    }, [id, type])

    const onUpdateContact = async (param) => {
        let temp = { ...detail, ...param };
        if (temp.phone_list && temp.phone_list.length > 0) {
            if (!temp.phone_list.includes(temp.phone_default)) {
                temp.phone_default = temp.phone_list[0]
            }
        }
        if (temp.email_list && temp.email_list.length > 0) {
            if (!temp.email_list.includes(temp.email_default)) {
                temp.email_default = temp.email_list[0]
            }
        }
        if (type === "CONTACT") {
            const uc = new UpdateContactUseCase(temp);
            let res = await uc.process()
            return res;
        } else {
            const uc = new UpdateCustomerUseCase(temp);
            let res = await uc.process()
            return res;
        }

    }

    const onUpdateLevelContactV2 = async (level_id?: number): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc
        const resCheck = await ContactAPI.updateLevelContactV2(detail?.id, { level_id: level_id });
        if (resCheck.Status) {
            await getTrackerToLead();
            resUc.status = true
            resUc.message = resCheck.Message
            resUc.data = resCheck.Data.data
        }
        resUc.message = resCheck.Message
        return resUc
    }

    const getTrackerToLead = React.useCallback(async () => {
        if (id) {
            setLoadingTracker(true)
            let resApi = await ContactAPI.listTrackerOfLead(id)
            if (resApi.Status) {
                let tracker = resApi.Data.data.sort((a, b) => a.sort_order - b.sort_order)
                setTrackers(tracker)
                setTrackersFormatted(formatDataTracker(tracker))
            }
            setLoadingTracker(false)
        }
    }, [id])


    const asignTrackerToLeadAndCustomer = async (trackerIds: number[]): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc
        let resCheck;
        if (type === "CUSTOMER") {
            resCheck = await CustomerAPI.asignTrackerToCustomer(detail?.id, { tracker_ids: trackerIds });
        }
        if (type === "CONTACT") {
            resCheck = await ContactAPI.asignTrackerTolead(detail?.id, { tracker_ids: trackerIds });
        }
        if (resCheck.Status) {
            if (type === "CUSTOMER") {
                getTrackerToCustomer()
            }
            if (type === "CONTACT") {
                getTrackerToLead()
            }
            resUc.status = true
            resUc.message = resCheck.Message
            resUc.data = resCheck.Data.data
        }
        resUc.message = resCheck.Message
        return resUc
    }

    const pauseTrackerToLead = async (trackerId?: number): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc
        const resCheck = await ContactAPI.pasuseTracker(detail?.id, { tracker_id: trackerId });
        if (resCheck.Status) {
            getTrackerToLead();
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
        if (type === "CONTACT") {
            if (!detail?.id) return resUc
            const resCheck = await ContactAPI.stopTracker(detail?.id, { tracker_id: trackerId });
            if (resCheck.Status) {
                getTrackerToLead();
                resUc.status = true
                resUc.message = resCheck.Message
                resUc.data = resCheck.Data.data
            }
            resUc.message = resCheck.Message
        } else {
            const resCheck = await CustomerAPI.stopTracker(detail?.id, { tracker_id: trackerId });
            if (resCheck.Status) {
                await getTrackerToCustomer();
                resUc.status = true
                resUc.message = resCheck.Message
                resUc.data = resCheck.Data.data
            }
        }
        return resUc
    }
    const continueTracker = async (trackerId?: number): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc;
        if (type === "CUSTOMER") {
            const resCheck = await CustomerAPI.continueTracker(detail?.id, { tracker_id: trackerId });
            if (resCheck.Status) {
                await getTrackerToCustomer();
                resUc.status = true
                resUc.message = resCheck.Message
                resUc.data = resCheck.Data.data
            }
            resUc.message = resCheck.Message
        }
        else {
            const resCheck = await ContactAPI.continueTracker(detail?.id, { tracker_id: trackerId });
            if (resCheck.Status) {
                getTrackerToLead();
                resUc.status = true
                resUc.message = resCheck.Message
                resUc.data = resCheck.Data.data
            }
            resUc.message = resCheck.Message
        }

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

        if (!detail?.id) return resUc;
        if (type === "CUSTOMER") {
            const resCheck = await CustomerAPI.replaceTracker(detail?.id, paramToCall);
            if (resCheck.Status) {
                await getTrackerToCustomer();
                resUc.status = true
                resUc.message = resCheck.Message
                resUc.data = resCheck.Data.data
            }
            resUc.message = resCheck.Message
        }
        if (type === "CONTACT") {
            const resCheck = await ContactAPI.replaceTracker(detail?.id, paramToCall);
            if (resCheck.Status) {
                getTrackerToLead();
                resUc.status = true
                resUc.message = resCheck.Message
                resUc.data = resCheck.Data.data
            }
            resUc.message = resCheck.Message
        }
        return resUc
    }

    const resetTrackerTolead = async (trackerId?: number): Promise<ResponseUseCase<any>> => {
        let resUc: ResponseUseCase<any> = {
            status: true,
            message: "",
        }
        if (!detail?.id) return resUc
        const resCheck = await ContactAPI.resetTrackerSet(detail?.id, { tracker_id: trackerId });
        if (resCheck.Status) {
            getTrackerToLead();
            resUc.status = true
            resUc.message = resCheck.Message
            resUc.data = resCheck.Data.data
        }
        resUc.message = resCheck.Message
        return resUc
    }


    const onUpdateProductContact = async (item) => {
        setLoading(true)
        const res = await ContactAPI.updateContact(detail!.id!, {
            ...detail,
            interested_products: [item.sku],
        })
        if (res.Status) {
            await getDetail();
        }
        setLoading(false)
    }

    const getTrackerToCustomer = React.useCallback(async () => {
        if (detail?.id && type === "CUSTOMER") {
            setLoadingTracker(true)
            let resApi = await CustomerAPI.listTrackerOfCustomer(detail?.id)
            if (resApi.Status) {
                let tracker = resApi.Data.data.sort((a, b) => a.sort_order - b.sort_order)
                setTrackers(tracker)
                setTrackersFormatted(formatDataTracker(tracker))
            }
            setLoadingTracker(false)
        }
    }, [detail])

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

    let providerHistory = React.useMemo(() => {
        let p = new ListHistorySupportProvider();
        p.setFilter({
            object_id: id, month: moment().month() + 1, year: moment().year(),
            care_for_type: type === "CONTACT" ? CARE_FOR_TYPE.LEAD : CARE_FOR_TYPE.CUSTOMER,
            created_at: 'DESC', idTypeFilter: 0
        })
        return p;
    }, [id])

    const getListTimeLine = async () => {
        let listTimeLine: any[] = []
        let params = {
            object_id: id,
            care_for_type: type === "CONTACT" ? CARE_FOR_TYPE.LEAD : CARE_FOR_TYPE.CUSTOMER,
        }
        const res = await ContactAPI.listTimeLine(params)
        if (res.Status) {
            listTimeLine = res.Data.data
        }
        setListTimeLine(listTimeLine)
    }

    const formatDataTracker = (data: TrackerModel[]): TrackerModel[] => {
        const map: { [key: number]: LeadLevelStatus } = {}
        const result: TrackerModel[] = [];
        let result2: LeadLevelSetModel = {
            category_ids: [],
            product_ids: [],
            levels: [],
        };
        data.forEach(item => {
            const result3: LeadLevelStatus[] = [];
            if (item.id && item.tracker) {
                item?.tracker?.levels?.forEach(it => {
                    if (it.id) {
                        map[it.id] = { ...it, children: [] };
                    }
                });

                item?.tracker?.levels?.forEach(it => {
                    if (it.id) {
                        if (it?.lead_level_parent_id) {
                            // map[it.lead_level_parent_id].children!.push(map[it.id]);
                            map[it.lead_level_parent_id].children!.push(it);
                        } else {
                            result3.push(map[it.id]);
                        }
                    }
                });
                result2 = { ...item.tracker, levels: result3 };
            }
            result.push({ ...item, tracker: result2 })
        })
        return result;
    };

    const onUpdateUserConfigs = async (params) => {
        const resApi = {
            Status: false,
            Message: "",
        }
        try {
            let res;
            if (type === "CUSTOMER") {
                res = await CustomerAPI.updateUserConfigs(params);
            }
            if (type === "CONTACT") {
                res = await ContactAPI.updateUserConfigs(params);
            }
            if (res.Status) {
                setDetail(res?.Data?.data);
                resApi.Status = true;
                resApi.Message = res.Message;
            } else {
                resApi.Message = res.Message;
            }
        } catch (error) {
            resApi.Message = error as string;
        }
        return resApi

    }

    React.useEffect(() => {
        if (detail?.id) {
            getTrackerToCustomer()
        }
    }, [detail])

    React.useEffect(() => {
        if (id)
            getDetail()
    }, [id])

    React.useEffect(() => {
        if (id && type === "CONTACT") {
            getTrackerToLead()
        }
        if (id && type === "CUSTOMER") {
            getTrackerToCustomer()
        }
    }, [id, type])

    React.useEffect(() => {
        if (id) {
            getListTimeLine()
        }
    }, [id, loadingHistory])

    return <ContactDetailContext.Provider
        value={{
            detail, getDetail, trackers, setDetail,
            onUpdateLevelContactV2,
            pauseTrackerToLead,
            continueTracker,
            changeTracker,
            stopTracker,
            asignTrackerToLeadAndCustomer,
            resetTrackerTolead,
            phoneContactDefault, setPhoneContactDetail,
            loadingTracker,
            loading,
            onUpdateProductContact,
            activeIndex,
            setActiveIndex,
            providerHistory,
            onUpdateContact,
            type,
            onUpdateLevelCustomer,
            asignTrackerToCustomer,
            resetTrackerToCustomer,
            pauseTrackerToCustomer,
            listTimeLine,
            loadingHistory,
            setLoadingHistory,
            trackersFormatted,
            onUpdateUserConfigs
        }}
    >
        {children}
    </ContactDetailContext.Provider>
}



