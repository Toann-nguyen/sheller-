import Scheduler, { Editing, SchedulerTypes } from 'devextreme-react/scheduler';
import { SelectBox } from 'devextreme-react/select-box';
import { useEffect, useRef, useState } from 'react';
import { data } from 'src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/tabs-interact/data';
import { ModalPlacingAppointment } from './schedular/modal-placing-appointment';

const currentDate = new Date(); // Ensure this is always defined
const views: SchedulerTypes.ViewType[] = ['day', 'week', 'month']; // Define possible views

export const TabScheduleAppointment = () => {
  const schedulerRef = useRef<Scheduler>(null);
  const [isOpenModal, setOpenModal] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<SchedulerTypes.ViewType>('month'); // Initialize with a valid type

  const monthOptions = [
    { text: 'January', value: 0 },
    { text: 'February', value: 1 },
    { text: 'March', value: 2 },
    { text: 'April', value: 3 },
    { text: 'May', value: 4 },
    { text: 'June', value: 5 },
    { text: 'July', value: 6 },
    { text: 'August', value: 7 },
    { text: 'September', value: 8 },
    { text: 'October', value: 9 },
    { text: 'November', value: 10 },
    { text: 'December', value: 11 },
  ];

  const handleTodayClick = () => {
    schedulerRef.current?.instance?.option('currentDate', new Date());
  };

  const handlePrevMonthClick = () => {
    const schedulerInstance = schedulerRef.current?.instance;
    if (schedulerInstance) {
      const currentDate = schedulerInstance.option('currentDate') as Date; // Cast to Date
      schedulerInstance.option('currentDate', new Date(currentDate.setMonth(currentDate.getMonth() - 1)));
    }
  };

  const handleNextMonthClick = () => {
    const schedulerInstance = schedulerRef.current?.instance;
    if (schedulerInstance) {
      const currentDate = schedulerInstance.option('currentDate') as Date; // Cast to Date
      schedulerInstance.option('currentDate', new Date(currentDate.setMonth(currentDate.getMonth() + 1)));
    }
  };

  const handleMonthChange = (e) => {
    const newDate = new Date(currentDate.getFullYear(), e.value, 1);
    schedulerRef.current?.instance?.option('currentDate', newDate);
  };

  const handleViewChange = (e) => {
    setCurrentView(e.value as SchedulerTypes.ViewType); // Cast to expected type
    schedulerRef.current?.instance?.option('currentView', e.value);
  };

  useEffect(() => {
    const schedulerInstance = schedulerRef.current?.instance;
    if (schedulerInstance) {
      schedulerInstance.option('toolbar.items', [
        {
          location: 'before',
          widget: 'dxButton',
          options: {
            icon: 'today',
            text: 'Today',
            onClick: handleTodayClick,
          },
        },
        {
          location: 'before',
          widget: 'dxButton',
          options: {
            icon: 'chevronleft', // Left arrow icon
            onClick: handlePrevMonthClick,
          },
        },
        {
          location: 'before',
          widget: 'dxButton',
          options: {
            icon: 'chevronright', // Right arrow icon
            onClick: handleNextMonthClick,
          },
        },
        {
          location: 'before',
          template: () => (
            <SelectBox
              items={monthOptions}
              displayExpr="text"
              valueExpr="value"
              value={currentDate.getMonth()}
              onValueChanged={handleMonthChange}
            />
          ),
        },
        {
          location: 'after',
          widget: 'dxSelectBox',
          options: {
            items: views,
            value: currentView,
            onValueChanged: handleViewChange,
            displayExpr: (item) => item?.charAt(0).toUpperCase() + item?.slice(1), // Capitalize the view name
            valueExpr: 'value',
          },
        },
      ]);
    }
  }, [currentView]);

  return (
    // <Scheduler
    //   ref={schedulerRef}
    //   timeZone="America/Los_Angeles"
    //   dataSource={data}
    //   views={views}
    //   defaultCurrentView={currentView} // Ensure this is a valid view
    //   defaultCurrentDate={currentDate} // This is always defined
    //   height={870}
    // />


    <Scheduler
      // timeZone="America/Los_Angeles"
      dataSource={data}
      views={views}
      defaultCurrentView="month"
      defaultCurrentDate={new Date()}
      height={"100%"}
      onCellClick={(e) => {
          setOpenModal(true);
      }}
    // startDayHour={9} 
    >
      <Editing
        allowAdding={false}
        allowDeleting={false}
        allowResizing={false}
        allowDragging={false}
        allowUpdating={false}
      />
      <ModalPlacingAppointment
        isOpenModal={isOpenModal}
        setOpenModal={setOpenModal}
      />
    </Scheduler>
  );
};
