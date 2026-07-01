import { NotificationSettingContextType, useNotificationSettingContext } from 'core-modules';
import { debounce } from 'debounce';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';

interface IProps {
    context?: any;
}

export const FilterNotificationActions = observer((context: IProps) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_template" });
    const { filter } = useNotificationSettingContext() as NotificationSettingContextType;

    return (
        <div className='w-full h-auto flex-none flex flex-row space-x-1 justify-between'>
            <div
                className={
                    'border border-gray-100 px-3 w-1/2 my-[6px] ml-3 h-9 flex group-focus-within:border-blue-600 items-center rounded '
                }
            >
                <IconBase icon='search-outline' size={'16px'} />
                <input
                    className='w-full text-md ml-2 bg-transparent outline-none border-0'
                    placeholder={'Tìm kiếm'}
                    onChange={debounce((value) => {
                        if (value.target.value.length > 2) {
                            filter.query = value.target.value;
                            // onRefresh()
                        }
                        if (!value.target.value) {
                            filter.query = undefined
                            // onRefresh()
                        }
                    }, 1000)}
                />
            </div>
        </div>
    )
})