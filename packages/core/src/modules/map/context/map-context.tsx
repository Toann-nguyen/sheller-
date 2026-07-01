
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from "react";
import { ListMeetupsProvider } from '../../sale';

export class MapData {
    @observable showRestaurant: boolean = false;
    @observable detailRestaurant?: any = undefined;
    @observable isPopupFullScreen: boolean = false;
    @observable showCoffee: boolean = false;
    @observable detailCoffee?: any = undefined;
    @observable isDetailFull: boolean = false;

    constructor() {
        makeObservable(this);
    }
}

export class MapContextType {
    data!: MapData;
    providerMeetup!: ListMeetupsProvider;
};

interface IProviderProps {
    children: React.ReactNode;
}

export const MapContext = React.createContext<MapContextType>({
    data: new MapData(),
    providerMeetup: new ListMeetupsProvider(),
});

export const useMapContext = () => {
    return React.useContext(MapContext) as MapContextType;
}

export const MapProvider = observer(({ children }: IProviderProps) => {
    let context = useMapHook();

    return <MapContext.Provider value={context}>
        {children}
    </MapContext.Provider>
})

const useMapHook = () => {
    const [data, setData] = React.useState<MapData>(new MapData());
    let providerMeetup = React.useMemo(() => {
        let p = new ListMeetupsProvider();
        return p;
    }, [])

    React.useEffect(() => {
        providerMeetup.refreshData();
    }, [providerMeetup])

    return {
        data,
        providerMeetup,
    }
}