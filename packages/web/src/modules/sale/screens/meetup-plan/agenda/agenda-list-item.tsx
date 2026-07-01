import { Duration } from 'luxon';
import './agenda-list-item.scss';

const getFormattedDuration = ({ startDate, endDate }) => {
  return Duration.fromMillis(endDate - startDate)
    .rescale()
    .toFormat("h'h' m'm'");
};

const TimeContent = ({ appointment }) => {
  const start = appointment.startDate.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: 'numeric',
    hour12: false
  });
  return <div className='time'>
    <div className='start'>{start}</div>
    <div className='duration'>{getFormattedDuration(appointment)}</div>
  </div>;
};

export const AgendaListItem = ({ item, resources }) => {
  let temp = resources.find(i => i.id === item.calendarId);
  return <div className={"flex flex-row px-3 py-1"}>
    <div className='w-1 mr-1' style={{ backgroundColor: temp.color }} />
    <TimeContent appointment={item} />
    <div className='ml-2'>
      <div className='font-medium'>
        {temp?.name}
      </div>
      <div className='description-resource'>
        {temp?.text}
      </div>
    </div>
  </div>;
};
