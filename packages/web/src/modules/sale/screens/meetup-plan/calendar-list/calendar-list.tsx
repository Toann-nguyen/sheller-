import './calendar-list.scss';

import { useState } from 'react';

import { mdiCheckboxBlankOutline, mdiCheckboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Dropdown } from 'antd';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { Colors, colorPicker } from 'web-assets';
import { IconBase } from 'web-components';

export const CalendarList = ({ calendarItems, onSelectedCalendarsChange }) => {
  const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'schedule' });
  const [selectedItems, setSelectedItems] = useState<string[]>(calendarItems || []);
  const onSelectedItemKeysChange = (item) => {
    if (selectedItems.includes(item)) {
      let lst = selectedItems.filter(i => i !== item);
      setSelectedItems(lst);
      onSelectedCalendarsChange(lst);
    } else {
      let lst = [...selectedItems, item];
      setSelectedItems(lst);
      onSelectedCalendarsChange(lst);
    }
  }

  const renderSelectColor = () => {
    return (
      <div className=''>
        <div className="grid grid-cols-6 gap-2 bg-white p-2 rounded shadow-lg">
          {colorPicker.map((item, index) =>
            <button
              className={`hover:border border-[${item}]`}
              onClick={() => {
              }}
              key={index} style={{ width: 24, height: 24, backgroundColor: item }} />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className='flex flex-col w-full'>
      <div className='mb-3'>
        <span className='font-medium text-black'>{t("staff")}</span>
      </div>
      {calendarItems.map((item, index) =>
        <div key={index}
          className={classNames('group2 flex flex-row items-center justify-between w-full hover:bg-gray-100 py-2')}>
          <div className='items-center flex flex-row space-x-2'>
            <button
              onClick={() => onSelectedItemKeysChange(item)}
            >
              {selectedItems.includes(item) ?
                <Icon path={mdiCheckboxBlankOutline} size={"20px"} color={item.color} />
                :
                <Icon path={mdiCheckboxMarked} size={"20px"} color={item.color} />
              }
            </button>
            <span className='text-gray-700 text-lmd'>{item.name}</span>
          </div>
          <Dropdown
            trigger={['click']}
            dropdownRender={()=>renderSelectColor()}
          >
            <button className='group2-hover:visible invisible'>
              <IconBase icon='more-2' size={16} color={Colors.gray[900]} />
            </button>
          </Dropdown>
        </div>
      )}
    </div>
  );
};
