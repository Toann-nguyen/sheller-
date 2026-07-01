import { Dropdown } from 'antd';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
import { DropdownSelectEmployee } from 'web-container';

export const FilterChatContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('chat-report');
    const [selectedItem, setSelectedItem] = useState<any>();
    const items = [
        {
            key: 1,
            label: t('date'),
        },
        {
            key: 2,
            label: t('month'),
        },
        {
            key: 3,
            label: t('year'),
        },
    ];

    return (
        <div className='flex flex-row space-x-[10px] w-full px-3 pt-2 justify-between'>
          <DropdownSelectEmployee/>
          <Dropdown
                    trigger={["click"]}
                    menu={{
                        items,
                        selectable: true,
                        defaultSelectedKeys: [items[0].label],
                        onSelect: (selected) => {
                            setSelectedItem(selected.key);
                        },
                    }}
                >
                    <button className="space-x-1 border p-1 rounded-sm">
                        <span className="text-lmd font-medium">  {selectedItem ? items.filter(x => x.key == selectedItem).map((item => item.label)) : items[0].label}</span>
                        <IconBase icon="arrowdown" size={"16px"} />
                    </button>
                </Dropdown>

        </div>
    );
});
