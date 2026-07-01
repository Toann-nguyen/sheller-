
import { makeObservable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { MeetupPlanModel } from '../../../models';

export class MeetupPlanFilterType {

    constructor() {
        makeObservable(this);
    }
};

export class MeetupPlanScheduleContextType {
    data!: MeetupPlanModel[];
};

export const MeetupPlanScheduleContext = React.createContext<MeetupPlanScheduleContextType>({
    data: [],
});

export function useMeetupPlanSchedule(): MeetupPlanScheduleContextType {
    return React.useContext(MeetupPlanScheduleContext)
}

interface IProviderProps {
    children: React.ReactNode;
}

const MeetupPlanScheduleProvider = observer(({ children }: IProviderProps) => {
    let [data, setData] = React.useState<MeetupPlanModel[]>([]);
    

    async function request() {
        // let res = await ContactAPI.getMeetupPlan();
        // if (res.Status) {
        //     setData(res.Data.data);
        // }
    }

    React.useEffect(() => {
        request()
    }, [])

    return <MeetupPlanScheduleContext.Provider value={{
        data,
    }}>
        {children}
    </MeetupPlanScheduleContext.Provider >
})
export { MeetupPlanScheduleProvider };

