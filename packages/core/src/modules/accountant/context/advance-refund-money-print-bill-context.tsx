
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { createContext, useContext, useState } from "react";

interface Iprop {
    children?: React.ReactNode;
}

export type AdvanceMoneyPrintBillContextType = {
    dataPrint: DataAdvancePrintBill
}

export class DataAdvancePrintBill {
    @observable is_profresinal?: boolean = true
    @observable is_display_footer?: boolean = true

    @observable is_treasurer?: boolean = true //thủ quỹ
    @observable is_accountant?: boolean = true;
    @observable is_beneficiary?: boolean = true; //người thụ hưởng
    constructor() {
        makeObservable(this)
    }
}

export const AdvanceMoneyPrintBillContext = createContext<AdvanceMoneyPrintBillContextType>({
    dataPrint: new DataAdvancePrintBill()
})

export function useAdvanceMoneyPrintBillContext(): AdvanceMoneyPrintBillContextType {
    return useContext(AdvanceMoneyPrintBillContext)
}

export const AdvanceMoneyPrintBillProvider = observer(({ children }: Iprop) => {
    let [data, setData] = useState<DataAdvancePrintBill>(new DataAdvancePrintBill())

    return (
        <AdvanceMoneyPrintBillContext.Provider value={{ dataPrint: data }}>{children}</AdvanceMoneyPrintBillContext.Provider>
    )
})



