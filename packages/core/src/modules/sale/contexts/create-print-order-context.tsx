import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import { createContext, useContext, useState } from 'react';



export type CreatePrintOrderDetailModalType = {
    dataCreate: DataCreatePrintOrderDetailModalType;
    onClear: () => void
}

export class DataCreatePrintOrderDetailModalType {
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
    @observable sprint_square?: number = undefined
    @observable selectedItems = new Map();

    constructor() {
        makeObservable(this)
    }
}

export const CreatePrintOrderDetailModalContext = createContext<CreatePrintOrderDetailModalType>({
    dataCreate: new DataCreatePrintOrderDetailModalType(),
    onClear: () => { }
})

interface IProps {
    children: React.ReactNode
}

export const CreatePrintOrderDetailModalProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreatePrintOrderDetailModalContext()
    return (
        <CreatePrintOrderDetailModalContext.Provider value={zoomUsValue}>{children}</CreatePrintOrderDetailModalContext.Provider>
    )
})

export function useCreatePrintOrderDetailModalContext(): CreatePrintOrderDetailModalType {
    return useContext(CreatePrintOrderDetailModalContext)
}

function useProviderCreatePrintOrderDetailModalContext(): CreatePrintOrderDetailModalType {
    const [dataCreate, setDataCreate] = useState<DataCreatePrintOrderDetailModalType>(new DataCreatePrintOrderDetailModalType())
    const onClear = () => {
        setDataCreate(new DataCreatePrintOrderDetailModalType());

    }


    return {
        onClear: onClear,
        dataCreate: dataCreate,
    }
}