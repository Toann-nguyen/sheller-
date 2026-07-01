import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import React, { useContext, useState } from 'react'
import { AddvanceSettingAPI } from '../../../based/servers'
import { CONTRACT_TEMPLATE_TYPE, ResponseUseCase } from '../../../models'
import { ContractUseCase } from '../usecase/contract-usecase'
import { ManagementContractTemplateContextType } from './management-contract-template-context'

export type CreateContractTemplateContextType = {
    data: DataCreateContractTemplateType;
    onClear: () => void;
    onSubmit: () => Promise<any>;
}

export class DataCreateContractTemplateType {
    @observable id?: number = undefined
    @observable name: string = ''
    @observable contract_template_category_id?: CONTRACT_TEMPLATE_TYPE = undefined
    @observable description?: string = undefined
    @observable is_active?: number = 1
    @observable type: CONTRACT_TEMPLATE_TYPE = CONTRACT_TEMPLATE_TYPE.BUY

    @observable template_text: string = ""
    @observable errTemplateText?: string = ''
    @observable errName?: string = ''

    constructor() {
        makeObservable(this)
    }
}

export const CreateContractTemplateContext = React.createContext<CreateContractTemplateContextType>({
    data: new DataCreateContractTemplateType(),
    onSubmit: () => new Promise<any>(() => { }),
    onClear: () => { }
})

export function useCreateContractTemplateContext(): CreateContractTemplateContextType {
    return useContext(CreateContractTemplateContext)
}

interface IProps {
    children: React.ReactNode;
    context: any;
}

export const CreateContractTemplateProvider = observer(({ children, context }: IProps) => {
    const zoomUsValue = useProviderCreateContractTemplateContext(context)
    return <CreateContractTemplateContext.Provider value={zoomUsValue}>{children}</CreateContractTemplateContext.Provider>
})

function useProviderCreateContractTemplateContext(context): CreateContractTemplateContextType {
    const [data, setData] = useState<DataCreateContractTemplateType>(new DataCreateContractTemplateType())
    const { itemUpdate, setItemUpdate, isCreateOrUpdate } = useContext(context) as ManagementContractTemplateContextType;

    const initDataUpdate = (itemUpdate) => {
        if (itemUpdate) {
            Object.assign(data, itemUpdate);
        } else {
            Object.assign(data, new DataCreateContractTemplateType());
        }
    }

    React.useEffect(() => {
        if (isCreateOrUpdate) {
            if (itemUpdate) {
                initDataUpdate(itemUpdate)
            } else {
                initDataUpdate(undefined)
            }
        }
    }, [itemUpdate, isCreateOrUpdate])


    const onClear = () => {
        setData(new DataCreateContractTemplateType());
        setItemUpdate(undefined);
    }

    const onSubmit = async (): Promise<any> => {
        try {
            let res: ResponseUseCase<any> = {
                status: false,
                data: undefined,
                message: undefined
            }

            let param = {
                "contract_template_category_id": data.type,
                "name": data.name,
                "description": data.description,
                "is_active": data.is_active,
                "type": data.type,
                "template_text": data.template_text,
            }

            const uc = new ContractUseCase()
            let resUC;
            if (itemUpdate) {
                resUC = await AddvanceSettingAPI.updateTemplateContract(itemUpdate.id!, param)
            } else
                resUC = await AddvanceSettingAPI.createTemplateContract(param);
            if (resUC.Status) {
                res.status = true
                res.message = resUC.Message
            } else {
                res.status = false
                res.message = resUC.Message
            }
            return res
        } catch (e) {
            console.log(e);
        }
    }
    return {
        data: data,
        onSubmit: onSubmit,
        onClear
    }
}
