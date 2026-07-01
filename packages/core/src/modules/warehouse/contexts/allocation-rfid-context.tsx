import { runInAction } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { ActionCheckRFIDType, ActionScanRFIDType, WarehouseAPI } from "../../../based/servers";
import { AllocationOption, AllocationRFIDModel, AllocationRFIDStep, AllocationStatus } from "../../../based/servers/params/allocation-rfid.param";
import { socketRFIDService } from "../../../based/services/socket-rfid-service";
import { RFIDModel, ResponseUseCase } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementRFIDContext } from "./management-rfid-provider-context";

interface Iprop {
    children?: React.ReactNode;
}

export type AllocationRFIDContextType = {
    data: AllocationRFIDModel;
    clearData: () => void
    nextStep: () => Promise<ResponseUseCase<any>>;
    rejectDarft: () => void;
    onScan: () => void;
    onStop: () => void;
    onCheckRFID: () => Promise<void>;
}

export const AllocationRFIDContext = createContext<any>(
    {
        data: new AllocationRFIDModel(),
        clearData: () => { throw "" },
        nextStep: () => { throw "" },
        rejectDarft: () => { throw "" },
        onScan: () => { throw "" },
        onStop: () => { throw "" },
        onCheckRFID: () => { throw "" },
    }

)

export function useAllocationRFIDContext(): AllocationRFIDContextType {
    return useContext(AllocationRFIDContext)
}

export const AllocationRFIDContextProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderAllocationRFIDContext()

    return <AllocationRFIDContext.Provider value={zoomUsValue}>{children}</AllocationRFIDContext.Provider>
})

const useProviderAllocationRFIDContext = (): AllocationRFIDContextType => {
    const [data, setData] = useState<AllocationRFIDModel>(new AllocationRFIDModel())
    const { isAllocation, itemUpdate, listDeviceRFID, isRefreshing, setItemUpdate, onRefresh } = useManagementRFIDContext()
    const { sessionStore } = useCoreStores();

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
                runInAction(() => {
                    check.count = check.count + 1;
                })
            } else {
                let model: RFIDModel = {
                    tag_id: res.data.idHex,
                    rssi: res.data.peakRssi,
                    factory: undefined,
                    hex_data: undefined,
                    count: 1,
                    rfid_reader_id: data.rfid_reader_id,
                }
                runInAction(() => {
                    data.dataTags = [...data.dataTags, model]
                })
            }
        }
    }

    useEffect(() => {
        if (listDeviceRFID && listDeviceRFID.length > 0) {
            data.rfid_reader_id = String(listDeviceRFID[0].id);
        }
    }, [listDeviceRFID])

    useEffect(() => {
        if (data.rfid_reader_id && isAllocation) {
            let rfidReaderDetail = listDeviceRFID?.find((item) => String(item.id) === data.rfid_reader_id)
            if (rfidReaderDetail)
                socketRFIDService.connect(rfidReaderDetail, callBackEvent);
        }
        return () => {
            socketRFIDService.disconnect();
        }
    }, [data.rfid_reader_id, isRefreshing, isAllocation])

    const onScan = () => {
        socketRFIDService.onStartScan();
    }

    const onStop = () => {
        socketRFIDService.onStopScan();
    }

    const rejectDarft = async () => {
        if (data.id) {
            let res = await WarehouseAPI.cancelAllocationRFID(Number(data.id));
            if (res.Status) {
                clearData();
            }
        }
    }

    const createNewDarft = async () => {
        let res = await WarehouseAPI.createAllocationRFID({
            status: AllocationStatus.DRAFT,
            warehouse: {
                id: sessionStore.warehouse_working?.id,
                name: sessionStore.warehouse_working?.name,
            }
        });
        if (res.Status) {
            Object.assign(data, res.Data.data)
            if (!data.config_allocation) {
                data.config_allocation = {
                    is_barcode_tag: 0,
                    is_key_tag: 0,
                    is_change_password_tag: 0,
                }
            }
            data.tag_date = moment().format("YYYY-MM-DD");
            data.step = 1;
            data.type = AllocationOption.RFID;
            data.actionScan = ActionScanRFIDType.NEW;
            data.actionCheck = ActionCheckRFIDType.CHECK;
        }
    }

    useEffect(() => {
        if (isAllocation) {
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
                if (!data.type)
                    data.type = AllocationOption.RFID;
                data.actionScan = ActionScanRFIDType.NEW;
                data.actionCheck = ActionCheckRFIDType.CHECK;
                if (data.type === AllocationOption.RFID) {
                    data.dataTags = itemUpdate.tag_infos?.map((item) => {
                        return {
                            tag_id: item.tag_id,
                            rssi: item.rssi,
                            product: {
                                id: item.product_id,
                                image_ids: item.product_image_id ? [item.product_image_id] : undefined,
                                name: item.product_name,
                                barcode: item?.barcode,
                                sku: item?.product_sku,
                            },
                            product_id: item.product_id,
                            counting_unit_id: item.counting_unit_id,
                            counting_unit_name: item.counting_unit_name,
                        }
                    })
                }
                if (data.type === AllocationOption.PRODUCT) {
                    data.dataTags = itemUpdate.tag_infos?.map((item) => {
                        return {
                            tag_id: item.tag_id,
                            rssi: item.rssi,
                        }
                    })
                }
                if (itemUpdate.product)
                    data.product = {
                        id: itemUpdate.product?.product_id,
                        barcode: itemUpdate.product?.barcode,
                        counting_unit_id: itemUpdate.product?.counting_unit_id,
                        counting_unit_name: itemUpdate.product?.counting_unit_name,
                        sku: itemUpdate.product?.product_sku,
                        quantity: itemUpdate.product?.quantity,
                        image_ids: itemUpdate.product?.image_ids ? itemUpdate.product?.image_ids : undefined,
                    }
            }
        } else {

        }
    }, [isAllocation, itemUpdate])

    const onSaveData = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let status = AllocationStatus.NEW;
        if (data.step === AllocationRFIDStep.CHECK) {
            status = AllocationStatus.INPROGESS;
            data.step = AllocationRFIDStep.SUCCESS;
        }
        if (data.step === AllocationRFIDStep.SUCCESS) {
            status = AllocationStatus.COMPLETED;
        }
        if (data.type === AllocationOption.PRODUCT) {
            status = AllocationStatus.COMPLETED;
            data.step = AllocationRFIDStep.SUCCESS;
        }

        let param: any = {
            id: data.id,
            code: data.code,
            status,

            warehouse: {
                id: data.warehouse?.id,
                name: data.warehouse?.name
            },
            tag_recipient: {
                id: data.tag_recipient?.id,
                fullname: data.tag_recipient?.fullname
            },
            tag_receiver: {
                id: data.tag_receiver?.id,
                fullname: data.tag_receiver?.fullname
            },
            storekeeper: {
                id: data.storekeeper?.id,
                fullname: data.storekeeper?.fullname
            },
            tag_date: data.tag_date,
            type: data.type,
            number_tag: data.dataTags.length,
            config_allocation: data.config_allocation,
            tag_infos: []
        }
        if (data.type === AllocationOption.RFID) {
            param.tag_infos = data.dataTags?.map(item => {
                return {
                    tag_id: item.tag_id,
                    product_image_id: item.product?.image_ids ? item.product?.image_ids[0] : undefined,
                    product_name: item.product?.name,
                    product_id: item.product?.id,
                    barcode: item.product?.barcode,
                    product_sku: item.product?.sku,
                    rfid_reader_id: data.rfid_reader_id,
                    counting_unit_id: item?.counting_unit_id,
                    counting_unit_name: item?.counting_unit_name,
                    quantity: 1,
                }
            })
        }
        if (data.type === AllocationOption.PRODUCT && data.product) {
            param.product = {
                "product_id": data.product?.id,
                "product_name": data.product?.name,
                "barcode": data.product?.barcode,
                "counting_unit_id": data.product?.counting_unit_id,
                "counting_unit_name": data.product?.counting_unit_name,
                "product_sku": data.product?.sku,
                "quantity": data.product?.quantity,
                "product_image_id": data.product?.image_ids ? data.product?.image_ids[0] : undefined,
            }
            param.tag_infos = data.dataTags?.map(item => {
                return {
                    tag_id: item.tag_id,
                    rfid_reader_id: data.rfid_reader_id,
                }
            })
        }

        let resData = await WarehouseAPI.updateAllocationRFID(param.id, {
            ...param,
            status,
        });
        if (resData.Status) {
            res.status = true;
            res.data = resData.Data.data;
            if (data.step === AllocationRFIDStep.SUCCESS) {
                onRefresh();
            }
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
        let object = new AllocationRFIDModel()
        Object.assign(data, { ...object, rfid_reader_id: data.rfid_reader_id });
        setItemUpdate(undefined);
        socketRFIDService.disconnect();
    }
    const onCheckRFID = async () => {
        data.checkProcess = true;
        data.actionCheck = ActionCheckRFIDType.CHECKING;
        let res = await WarehouseAPI.getTagRFID({ tag_id: data.dataTags.map(x => x.tag_id).join(",") });
        if (res.Status) {
            data.checkProcess = false;
            data.dataTags = data.dataTags.map((item) => {
                let check = res.Data.data.find((x) => x.tag_id === item.tag_id)
                if (check) {
                    item.status = check.status;
                }
                return item;
            })
        } else {
            data.checkProcess = false;
        }
    }

    return {
        data: data,
        nextStep,
        clearData: clearData,
        rejectDarft,
        onScan,
        onStop,
        onCheckRFID,
    }
}