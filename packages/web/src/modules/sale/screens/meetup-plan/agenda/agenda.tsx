import { useCallback } from 'react';
import './agenda.scss';

import Button from 'devextreme-react/button';

import { useScreenSize } from '../media-query';
import { AgendaListItem } from './agenda-list-item';

export const Agenda = ({ selectedAppointmentData = { startDate: new Date() }, toggleOpen, resources, items, showAppointmentTooltip }) => {
  const { isLarge } = useScreenSize();

  const formattedStartDate = selectedAppointmentData.startDate.toLocaleDateString('vi', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });

  const renderListItem = useCallback((item) => {
    return <AgendaListItem item={item} resources={resources} />;
  }, [resources]);

  return <div className='agenda h-full flex flex-col'>
    <div className='agenda-header'>
      <div className='date'>
        {formattedStartDate}
      </div>
      <Button
        icon={isLarge ? 'panelleft' : 'panel'}
        stylingMode='text'
        onClick={toggleOpen}
      />
    </div>
    <div className='overflow-y-auto flex flex-col space-y-2'>
      {items?.map((item, index) =>
        <button key={index}
          onClick={() => showAppointmentTooltip(item)}
        >
          {renderListItem(item)}
        </button>
      )}
    </div>
    {/* <List
      scrollingEnabled
      dataSource={items}
      itemRender={renderListItem}
      onItemClick={showAppointmentTooltip}
    /> */}
  </div>;
};
