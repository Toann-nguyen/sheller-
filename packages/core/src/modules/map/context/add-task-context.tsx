

import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from "react";
import { ContactModel, CustomerModel } from '../../../models';

export class AddTaskData {
    @observable customer?: CustomerModel = undefined;
    @observable contact?: ContactModel = undefined;
    @observable status?: number = 1;
    @observable purpose?: string = undefined;
    @observable address?: any = undefined;
    @observable typeTime: "TODAY" | "LONG_TIME" = "TODAY";
    @observable isRepeat: boolean = false;
    @observable endTime: number = 30;
    @observable timeStart: {
        hour: number,
        minute: number,
    } = {
            hour: moment().hour(),
            minute: moment().minute(),
        };
    @observable repeatData?: {
        type: "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY" | "CUSTOM";
        typeEnd: "UNDEFINED" | "DAY";
        dateEnd: moment.Moment;
        frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY",
        frequencyValue: number,
        frequencyWeek?: string[],
        frequencyMonth?: number[],
        frequencyYear?: string[],
        isDayInWeek?: boolean,
    } = {
            type: "DAILY",
            typeEnd: "UNDEFINED",
            dateEnd: moment(),
            frequency: "DAILY",
            frequencyValue: 1,
            frequencyWeek: [],
            frequencyMonth: [],
            frequencyYear: [],
            isDayInWeek: false,
        };

    @observable note?: string = undefined;

    constructor() {
        makeObservable(this);
    }
}

export class AddTaskContextType {
    data!: AddTaskData;
};

interface IProviderProps {
    children: React.ReactNode;
}

export const AddTaskContext = React.createContext<AddTaskContextType>({
    data: new AddTaskData(),
});

export const useAddTaskContext = () => {
    return React.useContext(AddTaskContext) as AddTaskContextType;
}

export const AddTaskProvider = observer(({ children }: IProviderProps) => {
    let context = useAddTaskHook();

    return <AddTaskContext.Provider value={context}>
        {children}
    </AddTaskContext.Provider>
})

const useAddTaskHook = () => {
    const [data, setData] = React.useState<AddTaskData>(new AddTaskData());
    return {
        data,
    }
}