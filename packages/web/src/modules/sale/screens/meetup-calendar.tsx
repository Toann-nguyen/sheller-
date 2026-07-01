import { MeetupPlanScheduleProvider } from 'core-modules';
import Calendar from 'devextreme-react/calendar';
import Scheduler, { Resource, SchedulerTypes } from 'devextreme-react/scheduler';
import SpeedDialAction from 'devextreme-react/speed-dial-action';
import Tooltip from 'devextreme-react/tooltip';
import { observer } from 'mobx-react';
import { Agenda } from './meetup-plan/agenda/agenda';
import { CalendarList } from './meetup-plan/calendar-list/calendar-list';
import { LeftSidePanel } from './meetup-plan/left-side-panel/left-side-panel';
import './meetup-plan/planning-scheduler.scss';
import { RightSidePanel } from './meetup-plan/right-side-panel/right-side-panel';
import { TooltipContentTemplate } from './meetup-plan/scheduler-tooltip/scheduler-tooltip';
import { useSchedulerLogic } from './meetup-plan/use-scheduler-logic';

const views: SchedulerTypes.ViewType[] = ['day', 'workWeek', 'month', 'agenda'];

const onAppointmentFormOpening = (e) => {
    const editor = e.form.getEditor('calendarId');
    if (e.appointmentData.calendarId === undefined) {
        editor.option('value', 0);
    }
};

export const PlanningSchedulerScreen = observer(() => {
    return <MeetupPlanScheduleProvider>
        <PlanningScheduler />
    </MeetupPlanScheduleProvider>
})

export const PlanningScheduler = () => {
    const {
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
        showAppointmentCreationForm,
        toggleRightPanelOpen,
    } = useSchedulerLogic();

    const CustomAppointment = ({ data }) => {
        console.log(data.appointmentData);
        let user = usersCare.find(x => x.id === data.appointmentData.calendarId);
        return <div style={{ borderColor: user.color, }}
            className='flex flex-row items-center space-x-1 px-2 pt-0.5'
        >
            <div className='w-2 h-2 flex-none rounded-full' style={{ backgroundColor: user.color }} />
            <span className=''>
                {data.appointmentData.text}
            </span>
        </div>
    }


    return <div className={'relative flex-grow-1 h-full w-full block'}>
        <div className={`view-wrapper-calendar`}>
            <div className='calendar-content'>
                <LeftSidePanel>
                    <div className={'left-content'}>
                        <div className='w-full'>
                            <Calendar
                                className='w-full'
                                value={date}
                                onValueChange={onSelectedDateChange}
                            />
                        </div>
                        <CalendarList
                            calendarItems={usersCare}
                            onSelectedCalendarsChange={onSelectedCalendarsChange}
                        />
                    </div>
                </LeftSidePanel>
                <div className='main-content'>
                    <Scheduler
                        ref={schedulerRef}
                        allDayPanelMode='hidden'
                        defaultCurrentView='month'
                        dataSource={tasks}
                        height='inherit'
                        currentDate={schedulerCurrentDate}
                        currentView={currentView}
                        onCurrentViewChange={onCurrentViewChange}
                        onAppointmentAdded={onAppointmentModified}
                        onAppointmentClick={onAppointmentClick}
                        onAppointmentDeleted={onAppointmentModified}
                        onAppointmentFormOpening={onAppointmentFormOpening}
                        onAppointmentTooltipShowing={onAppointmentTooltipShowing}
                        onCellClick={onCellClick}
                        showCurrentTimeIndicator={false}
                        startDayHour={4}
                        views={views}
                        appointmentComponent={CustomAppointment}
                    >
                        <Resource
                            dataSource={usersCare}
                            fieldExpr='calendarId'
                            label='Calendar'
                        />
                    </Scheduler>
                    <SpeedDialAction
                        icon='add'
                        onClick={showAppointmentCreationForm}
                    />

                    <Tooltip
                        ref={tooltipRef}
                        target={selectedAppointment?.target}
                        showEvent='click'
                        position={tooltipPosition}
                    >
                        <TooltipContentTemplate
                            deleteCurrentAppointment={deleteCurrentAppointment}
                            editCurrentAppointment={editCurrentAppointment}
                            selectedAppointmentData={selectedAppointment?.data} />
                    </Tooltip>
                </div>
                <RightSidePanel
                    showOpenButton={currentView === 'month'}
                    isOpened={rightPanelOpen}
                    toggleOpen={toggleRightPanelOpen}
                >
                    <Agenda
                        selectedAppointmentData={selectedAppointment?.data}
                        toggleOpen={toggleRightPanelOpen}
                        items={agendaItems}
                        resources={usersCare}
                        showAppointmentTooltip={showAppointmentTooltip}
                    />
                </RightSidePanel>
            </div>
        </div>
    </div>
};