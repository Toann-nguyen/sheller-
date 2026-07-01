import AsyncStorage from "@react-native-async-storage/async-storage";
import { convertBase64, tronLog } from "app-common";
import { makeAutoObservable, makeObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";
import { Alert } from "react-native";
// import { BluetoothEscposPrinter, BluetoothManager } from 'react-native-bluetooth-escpos-printer';
import {
    NetPrinter
} from 'react-native-thermal-receipt-printer-image-qr';
import { v4 } from "uuid";
class IValue {
    checked: boolean = true;
    value?: any;
}
export class IBillConfig {
    fontSize: 'large' | 'normal' = "normal";
    //TT chung
    logo: IValue = new IValue();
    companyCode: IValue = new IValue();
    phoneNumber: IValue = new IValue();
    address: IValue = new IValue();
    addressesStore: IValue = new IValue();
    qrCompanyCode: IValue = new IValue();
    title: IValue = new IValue();
    //tt khách hàng
    customerName: IValue = new IValue();
    customerPhone: IValue = new IValue();
    customerPoint: IValue = new IValue();
    customerAddress: IValue = new IValue();
    //nội dung thanh toán
    currency: IValue = new IValue();
    stt: IValue = new IValue();
    productName: IValue = new IValue();
    qty: IValue = new IValue();
    priceSetting: IValue = new IValue();
    amount: IValue = new IValue();
    //tt phiếu thu
    barcodeBill: IValue = new IValue();
    createdDateBill: IValue = new IValue();
    paymentDate: IValue = new IValue();
    confirmPaymentDate: IValue = new IValue();
    saleName: IValue = new IValue();
    noteBill: IValue = new IValue();
    //tt chi tiết nội dung thanh toán
    totalFee: IValue = new IValue();
    totalPromo: IValue = new IValue();
    totalDiscount: IValue = new IValue();
    //tt thu
    customerPayoff: IValue = new IValue();
    backMoney: IValue = new IValue();
    //tt thanh toán
    showPayType: IValue = new IValue();
    showVAT: IValue = new IValue();
    showAccountBanking: IValue = new IValue();
    qrPayment: IValue = new IValue();
    //tt thêm
    logoOres: IValue = new IValue();
    sloganOres: IValue = new IValue();
}

export class PrinterModel {
    @observable id: string = v4();
    @observable defaultName!: string;
    @observable name?: string;
    @observable address!: string;
    @observable deviceType: 'bluetooth' | 'lan' = "bluetooth";
    @observable paperSize: "58" | '80' = "58";
    @observable status: "connected" | "notconnect" = "notconnect";
    @observable isDefault: boolean = false;
    constructor() {
        makeObservable(this);
    }
}

export class PrinterStore {
    @observable configBillPrinter: IBillConfig = new IBillConfig();
    @observable printers?: PrinterModel[] = []
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'PrinterStore',
            properties: ['configBillPrinter', "printers"],
            storage: AsyncStorage,
            expireIn: 63115200000,
            // removeOnExpiration: true,
            // stringify: false,
            // debugMode: true,
        });
    }

    setDefault(printer) {
        this.printers?.map((item) => {
            item.isDefault = false;
        })
        printer.isDefault = true;
    }

    onPrinter = async (uri) => {
        let printer: PrinterModel | undefined = undefined;
        if (this.printerDefault?.status === "connected") {
            printer = this.printerDefault;
        }
        else if (!printer && this.printerReady) {
            printer = this.printerReady;
        }
        else {
            Alert.alert("Thông báo", "Không có máy in nào sẵn sàng hoạt động")
            return;
        }
        try {
            if (printer?.deviceType === "bluetooth") {
                let res = await convertBase64(uri);
                await BluetoothEscposPrinter.printerInit()
                await BluetoothEscposPrinter.printerAlign(
                    BluetoothEscposPrinter.ALIGN.CENTER,
                )
                await BluetoothEscposPrinter.setWidth(384);
                await BluetoothEscposPrinter.printPic(res, {});
            }
            if (printer?.deviceType === 'lan') {
                await NetPrinter.init().then(() => { })
                let status = await NetPrinter.connectPrinter(printer.address, 9100)
                if (status) {
                    tronLog('status', status)
                    let res = await convertBase64(uri);
                    if (res)
                        await NetPrinter.printImageBase64(res, { imageWidth: 575 })
                }
            }
        } catch (e: any) {
            Alert.alert("Thông báo", "Có lỗi khi kết nối đến máy in")
        }
    }

    onConnect = async (printer: PrinterModel) => {
        try {
            tronLog('printer', printer)
            if (printer.deviceType === "bluetooth") {
                let status = await this.onConnectPrinterBluetooth(printer.address);
                if (status) {
                    printer.status = "connected";
                }
                return status;
            }
            if (printer.deviceType === 'lan') {
                await NetPrinter.init().then(() => { })
                tronLog('init')
                let status = await NetPrinter.connectPrinter(printer.address, 631)
                tronLog('status', status)
                if (status && status.host) {
                    printer.status = "connected";
                    return true;
                }
            }
            return false;
        } catch (e) {
            // 
            return false;
        }
    }

    onConnectPrinterBluetooth = async (address) => {
        let res = await BluetoothManager.connect(address)
        tronLog('res', res)
        if (res)
            return true;
        return false
    }

    get printerReady() {
        return this.printers?.find(x => x.status === "connected");
    }

    get printerDefault() {
        if (this.printers && this.printers?.length > 0) {
            if (this.printers.length === 1) {
                return this.printers[0];
            } else {
                let printer = this.printers.find(x => x.isDefault)
                return printer;
            }
        }
        return undefined;
    }

    onRemove(printer: PrinterModel) {
        this.printers = this.printers?.filter(x => x.id !== printer.id);
    }

    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            this.printers = data?.printers?.map(item => {
                item.status = "notconnect"
                return item;
            })
            if (data?.configBillPrinter)
                this.configBillPrinter = data?.configBillPrinter;

            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
    }

}