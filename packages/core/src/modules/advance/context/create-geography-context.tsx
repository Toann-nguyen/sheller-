import { observer } from 'mobx-react';
import { createContext, useContext, useState } from 'react';
import { GeographyData } from '../../../based/servers';
import { ResponseUseCase } from '../../../models';

export const CreateGeographyContext = createContext<CreateGeographyType>(
    {
        data: new GeographyData(),
        onUpdate: () => new Promise(() => { }),
        clearData: () => { throw "" },
        setData: () => { },
        initData: () => { },
    }
)

export type CreateGeographyType = {
    data: GeographyData;
    onUpdate: () => Promise<ResponseUseCase<any>>;
    clearData: () => void;
    setData: (value: GeographyData) => void;
    initData: () => void
}

interface IProps {
    children: React.ReactNode
}

export const GeographyContextProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateGeographyContext()
    return (
        <CreateGeographyContext.Provider value={zoomUsValue}>{children}</CreateGeographyContext.Provider>
    )
})

export function useCreateGeographyContext(): CreateGeographyType {
    return useContext(CreateGeographyContext)
}

const useProviderCreateGeographyContext = (): CreateGeographyType => {
    const [data, setData] = useState<GeographyData>(new GeographyData())

    const onUpdate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        return res
    }

    const clearData = () => {
        let resetObject = new GeographyData()
        setData(resetObject)
    }

    const initData = () => {
        setData(new GeographyData())
    }

    // useEffect(() => {
    //     setData(new GeographyData())
    // }, [])

    return {
        data: data,
        onUpdate: onUpdate,
        initData: initData,
        clearData: clearData,
        setData: setData
    }
}