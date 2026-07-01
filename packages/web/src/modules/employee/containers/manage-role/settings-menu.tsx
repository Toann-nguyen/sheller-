import { useCreateRoleContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { dataSubMenu, staticDataMenu } from 'web-common';
import { CheckBox } from 'web-components';



export const SettingsMenu = observer(() => {
    const [t, i18n, ready] = useTranslation('route_name')
    const [t2] = useTranslation('manage-role');
    const { data, onToggleMenu } = useCreateRoleContext();
    const onToggleParentMenu = (route: string) => {
        onToggleMenu(route)
        if (data.setting.find(x => x === route)) {
            let concatMenu: string[] = [];
            let itemsSubmenu = dataSubMenu.filter(x => x.parent == route);
            itemsSubmenu.forEach(item => {
                if (!data.setting.includes(item.route)) {
                    concatMenu.push(item.route)
                }
            });
            data.setting = [...data.setting, ...concatMenu];
        } else {
            let temp: string[] = []
            let itemsSubmenu = dataSubMenu.filter(x => x.parent == route);
            data.setting.forEach(item => {
                if (!itemsSubmenu.find(x => x.route == item)) {
                    temp.push(item)
                }
            })
            data.setting = temp;
        }
    }

    const onCheckAll = (value) => {
        if (value) {
            data.setting = staticDataMenu.map(x => x.route);
            dataSubMenu.forEach(item => {
                if (!data.setting.includes(item.route)) {
                    data.setting.push(item.route)
                }
            });
        }
        else {
            data.setting = [];
        }
    }

    let isCheckAll = staticDataMenu.filter(x => data.setting.includes(x.route)).length === staticDataMenu.length;

    return (
        <div className='flex flex-col w-full h-full'>
            <div className='flex flex-row bg-blue-50 border-b border-blue-400 items-center text-llg px-3 text-black font-medium'>
                <CheckBox
                    checked={isCheckAll}
                    onChange={(value) => onCheckAll(value)}
                    primary
                />
                {t2('select_all')}
            </div>
            {staticDataMenu.map((item, index) =>
                <div key={index}>
                    <div className='flex flex-row items-center px-3 py-1 border-t border-gray-100'>
                        <CheckBox
                            primary
                            onChange={() => { onToggleParentMenu(item.route) }}
                            checked={!!data.setting.find(x => x == item.route)}
                        />
                        <span className='font-medium text-black'>{t(item?.route)}</span>
                    </div>
                    <ItemSubMenu parentMenu={item?.route} />
                </div>
            )}
        </div>
    );
});

interface IProps {
    parentMenu: string;
}
const ItemSubMenu = ({ parentMenu }: IProps) => {
    const [t, i18n, ready] = useTranslation('route_name')
    const { data, onToggleMenu } = useCreateRoleContext();
    let itemsSubmenu = dataSubMenu.filter(x => x.parent == parentMenu);
    const onToggleSubMenu = (item) => {
        onToggleMenu(item.route);
        let temp: string[] = []
        itemsSubmenu.forEach((item) => {
            if (data.setting.includes(item.route)) {
                temp.push(item.route)
            }
        })
        if (temp.length > 0) {
            if (data.setting.find(x => x !== item.parent)) {
                data.setting = [...data.setting, item.parent];
            }
        } else {
            if (temp.length === 0) {
                data.setting = data.setting.filter(x => x !== item.parent);
            }
            // data.setting = data.setting.filter(x => x !== item.parent);
        }
    }
    return <div className=''>
        {itemsSubmenu.map((item, index) =>
            <div key={index} className='flex flex-row items-center px-8 py-1 border-t border-gray-100'>
                <CheckBox
                    primary
                    onChange={() => { onToggleSubMenu(item) }}
                    checked={!!data.setting.find(x => x == item.route)}
                />
                <span className='text-gray-900'>{t(item.route)}</span>
            </div>
        )}
    </div>
}