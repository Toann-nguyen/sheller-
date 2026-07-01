import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { ActionScanRFIDType, CustomerAPI, IOrderCreate, ISaleOrderItem, ORDER_PAY_TYPE, OrderAPI, WarehouseAPI } from '../../../based/servers';
import { socketRFIDService } from '../../../based/services/socket-rfid-service';
import { CountingUnitQuantityModel, CustomerModel, ORDER_TYPE, POSOrderModel, POSProductExtend, ResponseUseCase, RFIDModel, TaxModel } from '../../../models';
import { useCoreStores } from '../../../stores';
import { usePosManagementContext } from './pos-provider';

export class POSOrderContextType {
    data!: POSOrderModel;
    updatePriceFromGroup!: () => void;
    onClear!: () => void;
    onPayment!: (isRfid?: boolean) => Promise<ResponseUseCase<any>>;
    onAddNewCustomer!: () => Promise<ResponseUseCase<any>>;
    onScan!: () => void;
    onStop!: () => void;
};

export const POSOrderContext = React.createContext<POSOrderContextType>({
    data: new POSOrderModel(),
    updatePriceFromGroup: () => { },
    onClear: () => { },
    onPayment: () => new Promise(() => { }),
    onAddNewCustomer: () => new Promise(() => { }),
    onScan: () => { },
    onStop: () => { },

});

export function usePOSOrderContext(): POSOrderContextType {
    return React.useContext(POSOrderContext)
}

interface IProviderProps {
    children: React.ReactNode;
    id: string;
}

export const POSOrderProvider = observer(({ children, id }: IProviderProps) => {
    const [data, setData] = React.useState<POSOrderModel>(new POSOrderModel());
    const { sessionStore, cacheStore } = useCoreStores();
    const [defaultCustomer, setDefaultCustomer] = React.useState();

    let managementContext = usePosManagementContext();
    const callBackEvent = (type, res) => {
        if (type === 'rfid/status') {
            if (res?.command === "stop") {
                data.actionScan = ActionScanRFIDType.STOP;
            }
            if (res?.command === "start") {
                data.actionScan = ActionScanRFIDType.SCANNING;
            }
        }
        if (type === 'rfid/event' && res) {
            let check = data.dataTags.find((item) => item.tag_id === res.data.idHex)
            if (check) {
                // check.count = check.count + 1;
            } else {
                let model: RFIDModel = {
                    tag_id: res.data.idHex,
                    rssi: res.data.peakRssi,
                    factory: undefined,
                    hex_data: undefined,
                    count: 1,
                    rfid_reader_id: String(managementContext.data?.rfid_reader_id),
                }
                data.dataTags = [...data.dataTags, model]
            }
        }
    }

    React.useEffect(() => {
        if (managementContext.data?.rfid_reader_id && managementContext.data.selerMode === "auto") {
            let rfidReaderDetail = managementContext.listDeviceRFID?.find((item) => item.id === managementContext.data?.rfid_reader_id)
            if (rfidReaderDetail)
                socketRFIDService.connect(rfidReaderDetail, callBackEvent);
        }
        return () => {
            socketRFIDService.disconnect();
        }
    }, [managementContext.data.rfid_reader_id, managementContext.data.selerMode]);


    React.useEffect(() => {
        let isMounted = true; // Biến cờ để kiểm tra xem component còn được mounted không
        const controller = new AbortController(); // Tạo AbortController để hủy bỏ yêu cầu cũ
        data.errorTags = false;
        if (data.dataTags.length > 0) {
            WarehouseAPI.getProductWithRFID({
                tag_id: data.dataTags.map(x => x.tag_id).join(","),
                signal: controller.signal // Truyền signal của AbortController vào request
            }).then((res) => {
                if (res.Status && isMounted) {
                    let temp: POSProductExtend[] = [];

                    res.Data.data.forEach(element => {
                        let model = new POSProductExtend();
                        model = element;
                        let check = temp.find(x => x.id === model.id && x.posQuantity && x.posQuantity.length > 0 && x.posQuantity[0].counting_unit_id === model.rfid_tag?.counting_unit_id);
                        if (check) {
                            check.posQuantity[0]!.qty! += 1;
                            check.posQuantity[0].tag_id = [...check.posQuantity[0].tag_id, model.rfid_tag?.tag_id!];
                        } else {
                            let qty = new CountingUnitQuantityModel();
                            qty.counting_unit_id = model.rfid_tag?.counting_unit_id;
                            qty.counting_unit_name = model.rfid_tag?.counting_unit_name;
                            qty.qty = 1;
                            qty.tag_id = [model.rfid_tag?.tag_id!];
                            let priceSettings = model.price_settings?.filter(x => x.counting_unit_id === qty.counting_unit_id);
                            let checkPriceGroup = priceSettings?.find(x => x.customer_group_id === data.customer_group_id);
                            if (checkPriceGroup) {
                                qty.price = checkPriceGroup?.price || 0;
                            } else {
                                qty.price = priceSettings?.find(x => x.customer_group_id === 0)?.price || 0;
                            }
                            model.posQuantity = [qty];
                            temp.push(model);
                        }
                    });

                    data.productSellAuto = temp;
                    if (res.Data.data.length !== data.dataTags.length) {
                        data.errorTags = true;
                    }
                }
            }).catch((err) => {
                if (err.name === 'AbortError') {
                    console.log('Previous API call aborted');
                } else {
                    console.error('API call failed', err);
                }
            });
        }

        return () => {
            isMounted = false;
            controller.abort();
        };
    }, [data.dataTags]);

    const onScan = () => {
        data.dataTags = [];
        socketRFIDService.onStartScan();
    }

    const onStop = () => {
        socketRFIDService.onStopScan();
    }

    React.useEffect(() => {
        data.id = id;
    }, [id])

    React.useMemo(async () => {
        let res = await CustomerAPI.detailCustomer(1);
        setDefaultCustomer(res.Data.data);
        data.customer = res.Data.data;
    }, [])

    const getBankDefault = () => {
        cacheStore.listPaymentMethods.forEach(item => {
            if (item?.money_accounts) {
                item.money_accounts?.forEach(money => {
                    if (money.is_default) {
                        data.payment_method = item;
                        data.payment_method_id = item.id;
                        data.money_account_id = money.id;
                        data.money_account = money;
                    }
                });
            }
        });
    }

    React.useEffect(() => {
        getBankDefault();
    }, [])

    const onClear = () => {
        let newObject = new POSOrderModel();
        Object.assign(data, newObject);
        data.products = [];
        data.id = id;
        data.customer = defaultCustomer;
        getBankDefault();
    }

    const onAddNewCustomer = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params = {
            name: data?.newCustomer?.name,
            email: data?.newCustomer?.email,
            phone_number: data?.newCustomer?.phone_number,
            gender: data?.newCustomer?.gender,
            language: data?.newCustomer?.language,
            dob: data.newCustomer?.dob ? moment(data.newCustomer?.dob).format("YYYY-MM-DD") : undefined,
            type: data.newCustomer?.type,
            note: data.newCustomer?.note,
        }

        let resUC = await CustomerAPI.createCustomer(params);
        if (resUC.Status) {
            res.status = true
            data.newCustomer = new CustomerModel();
            res.message = resUC.Message
        } else {
            res.status = false
            res.message = resUC.Message
        }
        return res
    }

    const updatePriceFromGroup = () => {
        data.products = data.products.map((item) => {
            let temp = item.counting_units?.find(x => x.id === item.posQuantity[0].counting_unit_id);
            let qty = new CountingUnitQuantityModel();
            qty.counting_unit_id = temp?.id;
            qty.counting_unit_name = temp?.name;
            qty.qty = item?.posQuantity[0].qty;
            let priceSettings = item.price_settings?.filter(x => x.counting_unit_id === qty.counting_unit_id);
            let checkPriceGroup = priceSettings?.find(x => x.customer_group_id === data.customer_group_id);
            if (checkPriceGroup) {
                qty.price = checkPriceGroup?.price || 0;
            } else {
                qty.price = priceSettings?.find(x => x.customer_group_id === 0)?.price || 0;
            }
            item.posQuantity = [qty];
            return item;
        })
    }

    const onPayment = async (isRfid?: boolean) => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        try {
            let params: IOrderCreate = new IOrderCreate();
            let products = data?.products;
            if (isRfid) {
                products = data?.productSellAuto;
            }

            products.forEach(product => {
                let item = new ISaleOrderItem();
                item.counting_units = product?.counting_units;
                item.image_ids = product?.image_ids;
                item.product_id = product?.id;
                item.name = product?.name;
                item.sku = product?.sku;
                item.barcode = product?.barcode;
                item.quantity = product?.posQuantity?.map((obj) => {
                    return {
                        qty_ordered: obj.qty,
                        counting_unit_id: obj.counting_unit_id,
                        counting_unit_name: obj.counting_unit_name,
                        price: obj.price,
                        real_price: obj.price,
                        tag_id: obj?.tag_id,
                    }
                });
                item.taxes = product.taxes as TaxModel[];
                params.sale_order_items.push(item);
            });

            let grand_total = 0;
            params.sale_order_items.forEach((saleItem) => {
                saleItem.quantity?.forEach((quantityItem) => {
                    grand_total += Number(quantityItem.real_price) * Number(quantityItem.qty_ordered)
                })
            })

            params.order = {
                is_pos_order: 1,
                receive_at_pos_id: 1,
                customer_id: data.customer?.id,
                grand_total: grand_total,
                discount_amount: data.discount,
                paynow: true,
                payment_method: data.payment_method.name,
                payment_method_id: data.payment_method_id,
                money_account_id: data?.money_account_id,
                pay_type: ORDER_PAY_TYPE.PAYOFF,
                pos_id: sessionStore.posAddress?.id,
                pos_info: sessionStore.posAddress,
                customer_group_id: data.customer_group_id,
                customer_group_info: data.customer_group,
                payment_refer_code: data.codePayment,
                type: [ORDER_TYPE.TYPE_POS],

                buyer_name: data.customer?.fullname,
                buyer_email: data.customer?.email,
                buyer_phone_number: data.customer?.phone_number,
                buyer_province_gso_id: data.customer?.default_address?.province_gso_id as string,
                buyer_district_gso_id: data.customer?.default_address?.district_gso_id as string,
                buyer_ward_gso_id: data.customer?.default_address?.ward_gso_id as string,
            }
            params.buyer_address_info = data.customer?.default_address

            const res = await OrderAPI.createOrder(params);
            if (res.Status) {
                uc.status = true;
                return uc;
            } else {
                uc.message = res.Message;
                return uc;
            }
        } catch (e) {
            uc.message = "error_not_found";
            return uc;
        }
    }

    return <POSOrderContext.Provider value={{
        data,
        updatePriceFromGroup,
        onClear,
        onAddNewCustomer,
        onPayment,
        onScan,
        onStop
    }}>
        {children}
    </POSOrderContext.Provider>
})
