import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { RollbackRFIDModel, RollbackStatus, WarehouseAPI } from "../../../based/servers";
import { socketRFIDService } from "../../../based/services/socket-rfid-service";
import { ResponseUseCase, RFIDModel } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementRFIDContext } from "./management-rfid-provider-context";

interface Iprop {
    children?: React.ReactNode;
}

export type RollbackRFIDContextType = {
    data: RollbackRFIDModel;
    clearData: () => void
    onSaveData: (isDraft?: boolean) => Promise<ResponseUseCase<any>>;
    nextStep: () => Promise<ResponseUseCase<any>>;
    onScan: () => void;
    onStop: () => void;
    rejectDarft: () => Promise<any>;
}

export const RollbackRFIDContext = createContext<any>(
    {
        data: new RollbackRFIDModel(),
        clearData: () => { throw "" },
        onSaveData: () => new Promise(() => { }),
        nextStep: () => { throw "" },
        onScan: () => { throw "" },
        onStop: () => { throw "" },
        rejectDarft: () => new Promise(() => { }),
    }

)

export function useRollbackRFIDContext(): RollbackRFIDContextType {
    return useContext(RollbackRFIDContext)
}

export const RollbackRFIDContextProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderRollbackRFIDContext()

    return <RollbackRFIDContext.Provider value={zoomUsValue}>{children}</RollbackRFIDContext.Provider>
})

const useProviderRollbackRFIDContext = (): RollbackRFIDContextType => {
    const [data, setData] = useState<RollbackRFIDModel>(new RollbackRFIDModel())
    const { isRollback, itemUpdate, listDeviceRFID, isRefreshing, setItemUpdate } = useManagementRFIDContext()
    const { sessionStore } = useCoreStores();

    const callBackEvent = (type, res) => {
        if (type === 'rfid/status') {
            if (res?.command === "stop") {
                data.isScanning = false;
            }
            if (res?.command === "start") {
                data.isScanning = true;
            }
        }
        if (type === 'rfid/event' && res) {
            let check = data.dataTags.find((item) => item.tag_id === res.data.idHex)
            if (check) {
                check.count = check.count + 1;
            } else {
                let model: RFIDModel = {
                    tag_id: res.data.idHex,
                    rssi: res.data.peakRssi,
                    factory: undefined,
                    hex_data: undefined,
                    count: 1,
                    rfid_reader_id: data.rfid_reader_id,
                }
                data.dataTags = [...data.dataTags, model]
            }
        }
    }

    useEffect(() => {
        if (listDeviceRFID && listDeviceRFID.length > 0) {
            data.rfid_reader_id = String(listDeviceRFID[0].id);
        }
    }, [listDeviceRFID])

    useEffect(() => {
        if (data.rfid_reader_id && isRollback) {
            let rfidReaderDetail = listDeviceRFID?.find((item) => String(item.id) === data.rfid_reader_id)
            if (rfidReaderDetail)
                socketRFIDService.connect(rfidReaderDetail, callBackEvent);
        }
        return () => {
            socketRFIDService.disconnect();
        }
    }, [data.rfid_reader_id, isRefreshing, isRollback])

    const onScan = () => {
        data.isScanning = true;
        socketRFIDService.onStartScan();
    }

    const onStop = () => {
        data.isScanning = false;
        socketRFIDService.onStopScan();
    }

    const rejectDarft = async () => {
        let res = await WarehouseAPI.cancelRevokeRFID(data.id);
        return res;
    }

    const createNewDarft = async () => {
        let res = await WarehouseAPI.createRevokeRFID({
            status: RollbackStatus.DRAFT,
            warehouse: {
                id: sessionStore.warehouse_working?.id,
                name: sessionStore.warehouse_working?.name,
            }
        });
        if (res.Status) {
            Object.assign(data, res.Data.data)
            data.step = 1;
            if (!data.revoke_date) {
                data.revoke_date = moment().format('YYYY-MM-DD')
            }
            if (!data.submitter_date) {
                data.submitter_date = moment().format('YYYY-MM-DD')
            }
        }
    }

    useEffect(() => {
        if (isRollback) {
            if (!itemUpdate)
                createNewDarft()
            else {
                Object.assign(data, itemUpdate)
                if (itemUpdate.status === 1 || itemUpdate.status === 5) {
                    data.step = 1;
                }
                if (itemUpdate.status === 2) {
                    data.step = 2;
                }
                if (itemUpdate.status === 3) {
                    data.step = 3;
                }
            }
        } else {

        }
    }, [isRollback, itemUpdate])

    const onSaveData = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let status = RollbackStatus.NEW;
        if (data.step === 2) {
            status = RollbackStatus.INPROGESS;
        }
        if (data.step === 3) {
            status = RollbackStatus.COMPLETED;
        }
        let param: any = {
            id: data.id,
            code: data.code,
            status,
            warehouse: {
                id: data.warehouse?.id,
                name: data.warehouse?.name
            },
            storekeeper: {
                id: data.storekeeper?.id,
                fullname: data.storekeeper?.fullname
            },
            tag_revoke: {
                id: data.tag_revoke?.id,
                fullname: data.tag_revoke?.fullname
            },
            revoke_date: data.revoke_date,
            reason: data.reason,
            submitter_date: data.submitter_date,
            submitter: {
                id: data.submitter?.id,
                fullname: data.submitter?.fullname
            },
            tag_infos: data.dataTags,
        }

        let resData = await WarehouseAPI.updateRevokeRFID(param.id, {
            ...param,
            status,
        });
        if (resData.Status) {
            res.status = true;
            res.data = resData.Data.data;
        } else {
            res.message = resData.Message;
        }
        return res;
    }

    const nextStep = async () => {
        data.step = data.step! + 1;
        return onSaveData();
    }

    const clearData = () => {
        let object = new RollbackRFIDModel();
        Object.assign(data, { ...object, rfid_reader_id: data.rfid_reader_id });
        setItemUpdate(undefined);
        socketRFIDService.disconnect();
    }

    useEffect(() => {
        if (data.step === 2) {
            let ids_tag = data.dataTags?.map((x) => x.tag_id);
            let ids = ids_tag?.join(",");
            if (ids_tag && ids_tag?.length > 0) {
                WarehouseAPI.getTagRFIDWithAllocation({ tag_id: ids }).then((res) => {
                    if (res.Status) {
                        data.tagsCheck = res.Data.data;
                        data.dataTags = data.dataTags?.map((item) => {
                            let tag = res.Data.data.find((x) => x.tag_id === item.tag_id);
                            if (tag) {
                                // item.rfid_allocation_code = tag.rfid_allocation_code;
                                // item.rfid_allocation_date = tag.rfid_allocation_date;
                                // item.rfid_import_code = tag.rfid_import_code;
                                // item.rfid_import_date = tag.rfid_import_date;
                            }
                            return item;
                        })
                    }
                })
            }
        }
    }, [data.step])

    return {
        data: data,
        onSaveData,
        clearData: clearData,
        nextStep,
        onScan,
        onStop,
        rejectDarft
    }
}