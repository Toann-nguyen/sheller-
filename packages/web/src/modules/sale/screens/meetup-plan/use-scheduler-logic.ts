import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Scheduler, { SchedulerTypes } from 'devextreme-react/scheduler';
import Tooltip from 'devextreme-react/tooltip';
import DataSource from 'devextreme/data/data_source';

import { MeetupPlanModel } from 'core-model';
import { ContactAPI } from 'core-server';
import moment from 'moment';
import { colorPicker } from 'web-assets';
import { findAllAppointmentsForDay } from './utils';

export const useSchedulerLogic = () => {
  const tooltipRef = useRef<Tooltip>(null);
  const schedulerRef = useRef<Scheduler>(null);
  const [agendaItems, setAgendaItems] = useState<{ startDate: Date }[]>();
  const [currentView, setCurrentView] = useState<SchedulerTypes.ViewType>('month');
  const [date, setDate] = useState<Date>(new Date());
  const [schedulerCurrentDate, setSchedulerCurrentDate] = useState<Date>(new Date());
  const [rightPanelOpen, setRightPanelOpen] = useState<boolean>(false);
  const [selectedAppointment, setSelectedAppointment] = useState<{ data, target }>();
  const [tasks, setTasks] = useState<DataSource>();
  // const [usersCare, setUsersCare] = useState<any[]>([]);
  const userCareRef = useRef<any[]>([]);
  const usersCare = userCareRef.current;

  function getRandomColorFromArray(colorArray) {
    var randomIndex = Math.floor(Math.random() * colorArray.length);
    var randomColor = colorArray[randomIndex];
    return randomColor;
  }

  const fetchData = useCallback(async () => {
    try {
      const res = await ContactAPI.getMeetupPlan();
      if (res.Status) {
        let newData = res.Data.data.map((item: MeetupPlanModel) => {
          let obj = {
            id: item.id,
            text: item.assign_to_name,
            startDate: item.time_start ? moment(item.time_start, "YYYY-MM-DD HH:mm:ss").toDate() : undefined,
            dueDate: item.time_start ? moment(item.time_start, "YYYY-MM-DD HH:mm:ss").toDate() : undefined,
            status: "Open",
            priority: "Low",
            owner: item.assign_to_name,
            company: "Super Mart of the West",
            manager: "Samantha Bright",
            progress: null,
            parentId: 13,
            endDate: item.time_end ? moment(item.time_end, "YYYY-MM-DD HH:mm:ss").toDate() : undefined,
            description: item.purpose,
            calendarId: item.assign_to_id
          }
          return obj;
        })

        let users: any[] = [];
        res.Data.data.forEach((user) => {
          if (!users.find((x) => x.id === user.assign_to_id)) {
            var randomColor = getRandomColorFromArray(colorPicker);
            users.push({
              id: user.assign_to_id,
              name: user.assign_to_name,
              color: randomColor,
              checkboxColor: randomColor,
            })
          }
        })
        userCareRef.current = users;
        // setUsersCare(users);
        setTasks(new DataSource(newData));
      }
    } catch (error) {
      // Handle errors
      console.error("Error fetching data:", error);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setAgendaItems(findAllAppointmentsForDay({ startDate: date }, tasks));
  }, [tasks]);

  const tooltipPosition: 'left' | 'right' | 'top' | 'bottom' = useMemo(() => {
    const classList = selectedAppointment?.target?.classList || selectedAppointment?.target?.[0]?.classList;
    return classList?.contains('dx-list') && rightPanelOpen ? 'left' : 'top';
  }, [selectedAppointment, rightPanelOpen]);

  const toggleRightPanelOpen = useCallback(() => {
    setRightPanelOpen(!rightPanelOpen);
    schedulerRef.current?.instance.repaint();
  }, [rightPanelOpen]);

  const onCurrentViewChange = useCallback((view) => {
    if (view === 'month') {
      setRightPanelOpen(true);
    }
    if (currentView === 'month' && view !== 'month') {
      setRightPanelOpen(false);
    }
    setCurrentView(view);
  }, [currentView]);

  const showAppointmentCreationForm = useCallback(() => {
    schedulerRef.current?.instance.showAppointmentPopup();
  }, []);

  const deleteCurrentAppointment = useCallback(() => {
    schedulerRef.current?.instance.deleteAppointment(selectedAppointment?.data);
    tooltipRef.current?.instance.hide();
  }, [selectedAppointment]);

  const editCurrentAppointment = useCallback(() => {
    schedulerRef.current?.instance.showAppointmentPopup(selectedAppointment?.data, false);
    tooltipRef.current?.instance.hide();
  }, [selectedAppointment]);

  const updateAgenda = useCallback((appointmentData) => {
    setAgendaItems(findAllAppointmentsForDay(appointmentData, tasks));
  }, [tasks]);

  const onAppointmentClick = useCallback((e) => {
    if (currentView === 'month' && !rightPanelOpen) {
      const appointmentData = e.appointmentData;
      setSelectedAppointment({ data: appointmentData, target: e.targetElement });
      updateAgenda(appointmentData);
      toggleRightPanelOpen();
    }
  }, [currentView, rightPanelOpen, updateAgenda, toggleRightPanelOpen]);

  const onAppointmentTooltipShowing = useCallback((e) => {
    e.cancel = true;
    const appointmentData = e.appointments[0].appointmentData;

    const isAppointmentCollectorClicked = (e) => {
      return e.targetElement?.[0]?.classList.contains('dx-scheduler-appointment-collector');
    };

    setSelectedAppointment({ data: appointmentData, target: e.targetElement });

    if (currentView === 'month' || isAppointmentCollectorClicked(e)) {
      updateAgenda(appointmentData);
    }
    if ((currentView === 'month' &&
      isAppointmentCollectorClicked(e)) &&
      !rightPanelOpen) {
      toggleRightPanelOpen();
    }
    else {
      tooltipRef.current?.instance.show();
    }
  }, [currentView, rightPanelOpen, updateAgenda, toggleRightPanelOpen]);

  const onSelectedCalendarsChange = useCallback((seletedCalendars) => {
    const removedResourceFilters = seletedCalendars
      .map((calendar) => calendar.id);

    tasks?.filter((task) => {
      return !removedResourceFilters.includes(task.calendarId);
    });

    tasks?.load().then(() => { updateAgenda(selectedAppointment?.data); });
  }, [tasks, selectedAppointment, updateAgenda]);

  const setCurrentDate = useCallback((selectedDate: Date) => {
    const schedulerInstance = schedulerRef.current?.instance;
    const startViewDate = schedulerInstance?.getStartViewDate();
    const endViewDate = schedulerInstance?.getEndViewDate();

    if (schedulerCurrentDate.getMonth() !== selectedDate.getMonth() ||
      startViewDate && startViewDate > selectedDate ||
      endViewDate && endViewDate < selectedDate
    ) {
      setSchedulerCurrentDate(selectedDate);
    }
    setDate(selectedDate);
  }, [schedulerCurrentDate]);

  const onSelectedDateChange = useCallback((e) => {
    const date = e instanceof Date ? e : new Date();
    setDate(date);
    setCurrentDate(date);
    setSelectedAppointment({ data: { startDate: date }, target: undefined });
    updateAgenda({ startDate: date });
  }, [updateAgenda, setCurrentDate]);

  const onAppointmentModified = useCallback((e) => {
    if (e.appointmentData.startDate.toDateString() === selectedAppointment?.data.startDate.toDateString()) {
      updateAgenda(e.appointmentData);
    }
  }, [selectedAppointment, updateAgenda]);

  const showAppointmentTooltip = useCallback((e) => {
    schedulerRef.current?.instance.showAppointmentTooltip(e.itemData, e.element);
  }, []);

  const onCellClick = useCallback((e) => {
    onSelectedDateChange(e.cellData.startDate);
    if (currentView === 'month' && e.cellData) {
      const cellAppointments = findAllAppointmentsForDay(e.cellData, tasks);
      if (cellAppointments.length > 1) {
        setSelectedAppointment({ data: e.cellData, target: null });
        setAgendaItems(cellAppointments);
        if (!rightPanelOpen) {
          toggleRightPanelOpen();
        }
      }
    }
  }, [currentView, rightPanelOpen, tasks, toggleRightPanelOpen, onSelectedDateChange]);

  return {
    agendaItems,
    currentView,
    date,
    rightPanelOpen,
    schedulerRef,
    schedulerCurrentDate,
    selectedAppointment,
    tasks,
    usersCare,
    tooltipPosition,
    tooltipRef,
    showAppointmentCreationForm,
    deleteCurrentAppointment,
    editCurrentAppointment,
    onCurrentViewChange,
    onAppointmentClick,
    onAppointmentTooltipShowing,
    onAppointmentModified,
    onCellClick,
    onSelectedDateChange,
    onSelectedCalendarsChange,
    showAppointmentTooltip,
    toggleRightPanelOpen,
  };
};