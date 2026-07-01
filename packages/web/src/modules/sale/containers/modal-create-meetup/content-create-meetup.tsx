import { useCreateMeetupContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { RadioGroup } from 'web-components';
import { CreateMeetupDateRange } from '../../components/create-meetup/create-meetup-date-range';
import { CreateMeetupInDay } from '../../components/create-meetup/create-meetup-in-day';
import { TabCalendarPlan } from './tab-calendar-plan';
interface IProps {
}
export const ContentCreateMeetup = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { data } = useCreateMeetupContext()

    return (
        <div className='w-full h-full flex flex-row border-t border-gray-100'>
            <div className='bg-gray-50 p-3 w-[360px] flex flex-col h-full flex-none'>
                <div className='mb-2 flex flex-col space-y-2'>
                    <span className=' font-medium text-lmd'>{t('purpose')}</span>
                    <textarea placeholder={t("enter_purpose")!}
                        className='focus:outline-none border w-full text-lmd p-3 rounded'
                        value={data!.purpose}
                        onChange={(e) => { data!.purpose = e.target.value }}
                    />
                </div>
                <div className='flex flex-row items-center space-x-2'>
                    <span className='font-medium text-lmd'>{t('time')}:</span>
                    <RadioGroup
                        data={[
                            {
                                value: 1,
                                label: t("in_day")
                            },
                            {
                                value: 2,
                                label: t("date_range")
                            }
                        ]}
                        primary
                        value={data!.type}
                        onChange={(value) => {
                            data!.type = value;
                        }}
                    />
                </div>
                {data?.type === 1 &&
                    <CreateMeetupInDay />
                }
                {data?.type === 2 &&
                    <CreateMeetupDateRange />
                }
            </div>
            <TabCalendarPlan />
        </div>
    );
});
