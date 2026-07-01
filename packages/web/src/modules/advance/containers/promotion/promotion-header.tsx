import { CreatePromotionContextProvider, useManagementPromotionContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, CollapseExtend, DatePickerCustom, IconBase } from 'web-components';
import { CreatePromotionContainer } from './create-promotion/create-promotion';
interface IProps {
}

export const PromotionHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('promotion');
    const { filter, itemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementPromotionContext()
    const divRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isCreateOrUpdate || itemUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate, itemUpdate])

    return (
        <div>
            {!isCreateOrUpdate &&
                <div className='h-12 px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('header')}</span>
                    {!isCreateOrUpdate &&
                        <div className='flex flex-row space-x-4'>
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='sort-outline' size={'16px'} />
                                <span className='text-md font-normal'>{t('created_at')}</span>
                            </div>
                            <DatePickerCustom
                                onChange={(start, end) => {
                                    filter!.start = start;
                                    filter!.end = end;
                                }}
                                startDate={moment(filter?.start)}
                                endDate={moment(filter?.end)}
                            />
                            <ButtonBase
                                iconLeft='add-outline'
                                label={t('add_new') || ''}
                                size='xs'
                                onClick={() => setCreateOrUpdate(true)}
                                template='ActionBlueOutline'
                            />
                        </div>
                    }
                </div>
            }
            <CreatePromotionContextProvider>
                <CollapseExtend isOpen={!!isCreateOrUpdate}>
                    <div ref={divRef}>
                        <CreatePromotionContainer />
                    </div>
                </CollapseExtend>
            </CreatePromotionContextProvider>
        </div>
    );
});
