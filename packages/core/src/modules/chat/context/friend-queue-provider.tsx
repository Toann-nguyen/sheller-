
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusChat, TYPE_DATE } from '../../../based/assets/static-data';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context/base-context';
import { ChatAPI } from '../../../based/servers';
import { FRIEND_QUEUE_STATE, FriendQueueModel, FriendQueueSumariesData } from '../../../models/friend-queue-model';
import { FriendQueueUseCase } from '../usecase';


class StatusFilterType {
    @observable type!: StatusChat;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class FriendQueueContextType extends IBaseContextType<FriendQueueModel, FilterFriendQueueType> {
    ddataaSumaries: FriendQueueSumariesData[] = []
}

export class FilterFriendQueueType {
    @observable state?: FRIEND_QUEUE_STATE[] = [
        FRIEND_QUEUE_STATE.NEW,
        FRIEND_QUEUE_STATE.INPROGESS,
        FRIEND_QUEUE_STATE.IS_NO_ACCEPT_AND_NAVIGATION,
        FRIEND_QUEUE_STATE.IS_REJECT,
        FRIEND_QUEUE_STATE.TARGET_INVALID,
        FRIEND_QUEUE_STATE.SUCCESS,
        FRIEND_QUEUE_STATE.ERROR,
        FRIEND_QUEUE_STATE.BUG,
        FRIEND_QUEUE_STATE.CANCEL,
    ]
    @observable sort?: string = '-' + StatusChat.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterType[] = [{
        type: StatusChat.created_at,
        start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
        end: moment().endOf('month').format('DD-MM-YYYY'),
    }]
    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const useFriendQueueContext = () => {
    return React.useContext(FriendQueueContext)
}

export const FriendQueueContext = React.createContext<FriendQueueContextType | null>(null)
const FriendQueueProvider = observer(({ children }: IProviderProps) => {
    const [ddataaSumaries, setDataSumaries] = React.useState<FriendQueueSumariesData[]>([])
    const context = useBaseContextProvider<FilterFriendQueueType, FriendQueueModel>(
        new FilterFriendQueueType(),
        request,
    )
    React.useEffect(() => {
        context.onRefresh()
        fechingSumariesInQueueData()
    }, [])

    const fechingSumariesInQueueData = async () => {
        let resApi = await ChatAPI.getSumariesFriendQueueList()
        if (resApi.Status) {
            setDataSumaries(resApi.Data.data)
        }
    }

    React.useEffect(() => {
        const interval = setInterval(() => {
            context.onRefreshCurentPage();
            fechingSumariesInQueueData();
        }, 20000); // 3000 ms = 3 seconds

        return () => {
            clearInterval(interval); // Clear interval when component unmounts
        };
    }, [context]);

    async function request(
        filter: FilterFriendQueueType,
        index,
        pageSize
    ): Promise<{ count: number; list: FriendQueueModel[]; offset: number }> {
        const uc = new FriendQueueUseCase()

        let newFilter = { ...filter }
        if (newFilter.types) {
            // @ts-ignore
            delete newFilter.types
        }

        return await uc.fetchInternal(
            {
                ...newFilter,
                [filter.types[0].type]: `${filter.types[0].start}${String(',')}${filter.types[0].end}`
            },
            index,
            pageSize
        )
    }


    return <FriendQueueContext.Provider value={{
        ...context,
        ddataaSumaries
    }}>{children}</FriendQueueContext.Provider>
});
export { FriendQueueProvider };

