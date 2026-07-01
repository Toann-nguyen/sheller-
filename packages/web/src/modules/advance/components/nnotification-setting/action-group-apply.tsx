import { NotifySettingEventList } from 'core-server';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { RoleTemplateApply } from './role-template-apply';

interface IProps {
    item: NotifySettingEventList;
}

export const AtionGroupApply = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_setting" });
    const { cacheStore: { listRole } } = useCoreStores()
    return (
        <div className='w-full flex flex-row p-3 border-b border-gray-100'>
            <div className='flex-1'>
                <span>{item.title}</span>
            </div>
            <div className='flex flex-col flex-[2]'>
                {listRole.map((el, index) => (
                    <RoleTemplateApply key={index} group={item} item={el} />
                ))}
            </div>
        </div>
    )
})
