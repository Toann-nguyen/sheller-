import { observer } from 'mobx-react';
import { createContext, useContext, useState } from 'react';
import { AddvanceSettingAPI, ShippingStatusExChangeModel } from '../../../based/servers';
import { ResponseUseCase } from '../../../models';

export const CreateShippingStatusExchangeContext = createContext<CreateShippingStatusExchangeType>(
    {
        data: new ShippingStatusExChangeModel(),
        onUpdateTrackingCode: () => new Promise<any>(() => { }),
        onClearData: () => { },
        onRefresh: () => { },
        isRefresh: undefined
    }
)

export type CreateShippingStatusExchangeType = {
    data: ShippingStatusExChangeModel;
    onUpdateTrackingCode: () => Promise<ResponseUseCase<any>>;
    onClearData: () => void
    onRefresh: () => void
    isRefresh?: boolean
}

interface IProps {
    children: React.ReactNode
}

export const ShippingStatusExchangeContextProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateShippingStatusExchangeContext()
    return (
        <CreateShippingStatusExchangeContext.Provider value={zoomUsValue}>{children}</CreateShippingStatusExchangeContext.Provider>
    )
})

export function useCreateShippingStatusExchangeContext(): CreateShippingStatusExchangeType {
    return useContext(CreateShippingStatusExchangeContext)
}

function useProviderCreateShippingStatusExchangeContext(): CreateShippingStatusExchangeType {
    const [data, setData] = useState<ShippingStatusExChangeModel>(new ShippingStatusExChangeModel())
    const [isRefresh, setRefresh] = useState<boolean | undefined>(undefined)
    const onClearData = () => {
        setData(new ShippingStatusExChangeModel())
    }
    const onRefresh = () => {
        setRefresh(true)
        setTimeout(() => {
            setRefresh(undefined)
        }, 1000)
    }

    const onUpdateTrackingCode = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            "tracking_statuses": data.listSystemShippingStatus.filter(el => el.newSatus.length > 0).map(el => {
                return {
                    "id": el.id,
                    "name": el.name,
                    "ship_vendors": [
                        {
                            "id": el.shipping_partner?.id,
                            "name": el.shipping_partner?.name,
                            "code": el.shipping_partner?.business_code,
                            "tracking_converts": el.newSatus.map(item => {
                                return {
                                    "name": item.name,
                                    "tracking_code": item.tracking_code?.toString()
                                }
                            })
                        }
                    ]
                }
            })
        }

        let resApi = await AddvanceSettingAPI.updateTrackingCode(param)
        if (resApi.Status) {
            res.message = resApi.Message
            res.status = true
        }
        res.message = resApi.Message
        return res
    }

    return {
        data: data,
        onClearData: onClearData,
        onRefresh: onRefresh,
        isRefresh: isRefresh,
        onUpdateTrackingCode: onUpdateTrackingCode
    }
}