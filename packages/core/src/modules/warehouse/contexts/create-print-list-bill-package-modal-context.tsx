import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import { createContext, useContext, useState } from 'react';
import { PackingPackageModel } from '../../../based/servers';



export type CreatePrintListBillPackageModalType = {
    dataCreate: DataCreatePrintListBillPackageModalType;
    onClear: () => void
}
export enum PAPER_SIZE_PACKAGES {
    SIMPLE_72X22MM = 1,
    SIMPLE_74X22MM = 2,
    SIMPLE_50X50MM = 3,
    FULL_100X150MM = 4,
    FULL_75X100MM = 5,
    FULL_70X100MM = 6,
}
export class DataCreatePrintListBillPackageModalType {
    @observable display_code_order?: boolean = true
    @observable display_description?: number = 0
    @observable display_logo?: boolean = false
    @observable display_created_at?: boolean = false
    @observable display_qr?: boolean = false
    @observable display_mass?: boolean = false
    @observable display_sender?: boolean = false
    @observable display_receiver?: boolean = false
    @observable display_content?: boolean = false
    @observable stamp_choose?: number = 0
    @observable stamp_copy?: boolean = false
    // @observable sprint_a6?: number = 0
    // @observable sprint_a7?: number = 0
    // @observable sprint_2stamp?: number = 0
    @observable sprint_square?: number = undefined
    @observable selectedItems = new Map();
    @observable selectedItemCodes: PackingPackageModel[] = [];
    @observable type_paper?: PAPER_SIZE_PACKAGES = PAPER_SIZE_PACKAGES.SIMPLE_74X22MM;
    constructor() {
        makeObservable(this)
    }
}

export const CreatePrintListBillPackageModalContext = createContext<CreatePrintListBillPackageModalType>({
    dataCreate: new DataCreatePrintListBillPackageModalType(),
    onClear: () => { }
})

interface IProps {
    children: React.ReactNode
}

export const CreatePrintListBillPackageModalProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreatePrintListBillPackageModalContext()
    return (
        <CreatePrintListBillPackageModalContext.Provider value={zoomUsValue}>{children}</CreatePrintListBillPackageModalContext.Provider>
    )
})

export function useCreatePrintListBillPackageModalContext(): CreatePrintListBillPackageModalType {
    return useContext(CreatePrintListBillPackageModalContext)
}

function useProviderCreatePrintListBillPackageModalContext(): CreatePrintListBillPackageModalType {
    const [dataCreate, setDataCreate] = useState<DataCreatePrintListBillPackageModalType>(new DataCreatePrintListBillPackageModalType())
    const onClear = () => {
        setDataCreate(new DataCreatePrintListBillPackageModalType());

    }


    return {
        onClear: onClear,
        dataCreate: dataCreate,
    }
}