import moment from 'moment';
import * as React from 'react';
import { StatusFilterContact, TYPE_DATE } from '../assets/static-data';
export type AdvanceCustomersContextType = {
  dateType: TYPE_DATE;
  typeFilter: StatusFilterContact;
  setDateType: (value: TYPE_DATE) => void;
  setTypeFilter: (value: StatusFilterContact) => void;
  startDate: moment.Moment;
  endDate: moment.Moment;
  setStartDate: (value) => void;
  setEndDate: (value) => void;
  has_assigned: 5 | 1 | 2 | 3;
  setHasAssigned: (value) => void;
};

interface IProviderProps {
  children: React.ReactChild
}

export const AdvanceCustomersContext = React.createContext<AdvanceCustomersContextType | null>(null);
const AdvanceCustomersProvider = ({ children }: IProviderProps) => {
  const [dateType, setDateType] = React.useState<TYPE_DATE>(TYPE_DATE.IN_MONTH);
  const [startDate, setStartDate] = React.useState<moment.Moment>(moment().startOf('month'));
  const [endDate, setEndDate] = React.useState<moment.Moment>(moment().endOf('month'));
  const [typeFilter, setTypeFilter] = React.useState<StatusFilterContact>(StatusFilterContact.assign_date);
  const [has_assigned, setHasAssigned] = React.useState<5 | 1 | 2 | 3>(5);
  return <AdvanceCustomersContext.Provider value={{ has_assigned, setHasAssigned, startDate, setStartDate, endDate, setEndDate, dateType, setDateType, typeFilter, setTypeFilter }}>
    {children}
  </AdvanceCustomersContext.Provider>
}
export { AdvanceCustomersProvider };

