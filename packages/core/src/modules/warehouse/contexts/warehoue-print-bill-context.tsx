
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { createContext, useContext, useState } from "react";

interface Iprop {
    children?: React.ReactNode;
}

export type WarehosuePrintBillContextType = {
    dataPrint: DataPrintBill
}

export class DataPrintBill {
    @observable is_created_at?: boolean = true
    @observable is_created_by?: boolean = true
    @observable is_exporter?: boolean = true
    @observable is_export_date?: boolean = true
    @observable is_total_payment?: boolean = true
    @observable is_phone_number?: boolean = true
    @observable is_address?: boolean = true
    @observable is_orders?: boolean = true
    @observable is_storekeeper?: boolean = true
    @observable is_accountant?: boolean = true
    @observable is_profresinal?: boolean = true
    @observable is_display_footer?: boolean = true
    @observable is_tax?: boolean = true
    @observable is_vendor_from?: boolean = true
    @observable is_vendor_email?: boolean = true
    @observable is_receiver?: boolean = true
    @observable is_receive_in_advance?: boolean = true
    @observable is_bill_note?: boolean = true
    @observable is_product_note?: boolean = true
    @observable is_reference?: boolean = true
    @observable is_shipping_fee?: boolean = true
    @observable is_importer?: boolean = true
    @observable is_export_warehouse_by?: boolean = true
    @observable is_request_by?: boolean = true
    @observable is_template?: boolean = true
    @observable is_img_product?: boolean = true
    @observable is_img_combo?: boolean = true
    @observable is_signature_packing?: boolean = true
    @observable is_creator?: boolean = true
    @observable is_code_packages?: boolean = true

    @observable is_payer?: boolean = true;
    @observable is_cashier?: boolean = true;
    @observable is_total?: boolean = true;
    @observable is_warehouse?: boolean = true;
    @observable is_imported_at?: boolean = true;
    @observable is_vendor?: boolean = true;
    @observable is_price?: boolean = true;
    @observable is_money?: boolean = true;
    @observable is_created_signature?: boolean = true;

    constructor() {
        makeObservable(this)
    }
}

export const WarehoseuPrintBillContext = createContext<WarehosuePrintBillContextType>({
    dataPrint: new DataPrintBill()
})

export function useWarehosuePrintBillContext(): WarehosuePrintBillContextType {
    return useContext(WarehoseuPrintBillContext)
}

export const WarehosuePrintBillProvider = observer(({ children }: Iprop) => {
    let [data, setData] = useState<DataPrintBill>(new DataPrintBill())

    return (
        <WarehoseuPrintBillContext.Provider value={{ dataPrint: data }}>{children}</WarehoseuPrintBillContext.Provider>
    )
})



