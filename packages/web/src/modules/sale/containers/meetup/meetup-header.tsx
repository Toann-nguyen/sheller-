import { CreateMeetupProvider, useManagementMeetupContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, CollapseExtend } from 'web-components';
import { CreateMeetupContainer } from './create-meetup/create-meetup';
interface IProps {
    // context: any;
}

export const MeetupHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });
    const { filter, isAdd, setAdd } = useManagementMeetupContext()

    return (
        <>
            {!isAdd &&
                <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')}</span>
                    {/* <div className='flex flex-row space-x-4'>
                <DatePickerCustom
                    onChange={(start, end) => {
                        filter!.start = start;
                        filter!.end = end;
                    }}
                    startDate={moment(filter?.start)}
                    endDate={moment(filter?.end)}
                />
            </div> */}
                    <ButtonBase label={t("add")!}
                        template='ActionBlueOutline'
                        size='xs'
                        iconLeft='add-outline'
                        onClick={() => setAdd(true)}
                    />
                </div>
            }
            <CollapseExtend isOpen={!!isAdd}>
                <CreateMeetupProvider>
                    <CreateMeetupContainer />
                </CreateMeetupProvider>
            </CollapseExtend>
        </>
    );
});
