import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { WarehouseAPI } from "../../../based/servers";
import { ActionScanRFIDType, AddRFIDStep, CreateRFIDModel } from "../../../based/servers/params/create-rfid.param";
import { socketRFIDService } from "../../../based/services/socket-rfid-service";
import { RFIDHistoryStatus, RFIDModel, ResponseUseCase } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementRFIDContext } from "./management-rfid-provider-context";

interface Iprop {
    children?: React.ReactNode;
}

export type CreateRFIDContextType = {
    data: CreateRFIDModel;
    clearData: () => void
    onSaveData: (isDraft?: boolean) => Promise<ResponseUseCase<any>>;
    nextStep: () => Promise<ResponseUseCase<any>>;
    onScan: () => void;
    onStop: () => void;
    rejectDarft: () => Promise<any>;
}

export const CreateRFIDContext = createContext<any>(
    {
        data: new CreateRFIDModel(),
        clearData: () => { throw "" },
        onSaveData: () => new Promise(() => { }),
        nextStep: () => { throw "" },
        onScan: () => { throw "" },
        onStop: () => { throw "" },
        rejectDarft: () => new Promise(() => { }),
    }

)

export function useCreateRFIDContext(): CreateRFIDContextType {
    return useContext(CreateRFIDContext)
}

export const CreateRFIDContextProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderCreateRFIDContext()

    return <CreateRFIDContext.Provider value={zoomUsValue}>{children}</CreateRFIDContext.Provider>
})

export const useProviderCreateRFIDContext = (): CreateRFIDContextType => {
    const [data, setData] = useState<CreateRFIDModel>(new CreateRFIDModel())
    const { isCreateOrUpdate, itemUpdate, setItemUpdate, listDeviceRFID, isRefreshing, onRefresh } = useManagementRFIDContext()
    const { sessionStore } = useCoreStores()

    const callBackEvent = (type, res) => {
        if (type === 'rfid/status') {
            if (res?.command === "stop") {
                // if (data.actionScan != ActionScanRFIDType.PAUSE && data.actionScan != ActionScanRFIDType.STOP) {
                //     data.actionScan = ActionScanRFIDType.STOP;
                // }
            }
            if (res?.command === "start") {
                data.actionScan = ActionScanRFIDType.SCANNING;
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
        if (data.rfid_reader_id && isCreateOrUpdate) {
            let rfidReaderDetail = listDeviceRFID?.find((item) => String(item.id) === data.rfid_reader_id)
            if (rfidReaderDetail)
                socketRFIDService.connect(rfidReaderDetail, callBackEvent);
        }
        return () => {
            socketRFIDService.disconnect();
        }
    }, [data.rfid_reader_id, isRefreshing, isCreateOrUpdate])

    const onScan = () => {
        socketRFIDService.onStartScan();
    }

    const onStop = () => {
        socketRFIDService.onStopScan();
    }

    const rejectDarft = async () => {
        let res = await WarehouseAPI.cancelListRFID(data.id);
        return res;
    }

    const createNewDarft = async () => {
        let res = await WarehouseAPI.createListAddRFID({
            status: RFIDHistoryStatus.STATUS_NEW,

        });
        if (res.Status) {
            Object.assign(data, {
                ...res.Data.data,
                material: data.material,
                tag_type: data.tag_type,
                tag: data.tag,
                long: data.long,
                width: data.width,
                height: data.height,
            })
            data.warehouse_id = sessionStore.warehouse_working?.id;
            data.warehouse_name = sessionStore.warehouse_working?.name;
            data.actionScan = ActionScanRFIDType.NEW;

        }
    }

    useEffect(() => {
        if (isCreateOrUpdate) {
            if (!itemUpdate)
                createNewDarft()
            else {
                if (itemUpdate.status === 2) {
                    data.step = 2;
                }
                if (itemUpdate.status === 3) {
                    data.step = 3;
                }
                Object.assign(data, itemUpdate);
                data.dataTags = itemUpdate?.tag_infos || [];
            }
        } else {

        }
    }, [isCreateOrUpdate, itemUpdate])

    const onSaveData = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let status = RFIDHistoryStatus.STATUS_NEW;
        if (data.step === 2) {
            status = RFIDHistoryStatus.STATUS_IN_PROGRESS;
        }
        if (data.step === 3) {
            status = RFIDHistoryStatus.STATUS_COMPLETED;
        }
        let param = {
            status,
            id: data.id,
            warehouse_id: data.warehouse_id,
            warehouse_name: data.warehouse_name,
            long: data.long,
            width: data.width,
            height: data.height,
            material: data.material,
            image_id: 0,
            tag_type: data.tag_type,
            tag: data.tag,
            description: data.description,
            tag_infos: data.dataTags
        }

        let resData = await WarehouseAPI.updateListAddRFID(data.id, {
            ...param,
        });
        if (resData.Status) {
            res.status = true;
            res.data = resData.Data.data;
            if (data.step === AddRFIDStep.SUCCESS) {
                onRefresh();
            }
        } else {
            res.message = resData.Message;
        }
        return res;
    }

    const nextStep = () => {
        data.step = data.step! + 1;
        return onSaveData();
    }

    useMemo(async () => {
        if (data.step === 2) {
            data.checkProcess = false;
            data.dataCheckTags = [];
            let res = await WarehouseAPI.getTagRFID({ tag_id: data.dataTags.map(x => x.tag_id).join(",") });
            if (res.Status) {
                data.checkProcess = true;
                data.dataCheckTags = res.Data.data;
                data.dataTags = data.dataTags.map((item) => {
                    let check = data.dataCheckTags.find((x) => x.tag_id === item.tag_id)
                    if (check) {
                        item.status = check.status;
                    }
                    return item;
                })
            }
        }
    }, [data.step])

    const clearData = () => {
        let object = new CreateRFIDModel()
        Object.assign(data, { ...object, rfid_reader_id: data.rfid_reader_id });
        setItemUpdate(undefined);
        socketRFIDService.disconnect();
    }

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