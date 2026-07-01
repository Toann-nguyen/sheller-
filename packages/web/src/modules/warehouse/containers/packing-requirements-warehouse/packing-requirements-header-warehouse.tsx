import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { CreatePackingRequirementsWareHousesContextProvider, useCreatePackingRequirementsgWarehousesContext, useManagementPackingRequirementsWarehousesContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, CollapseExtend, DatePickerCustom, IconBase } from 'web-components';
import { CreatePackingRequirementsWarehouseContainer } from './create-packing-requirements/create-packing-requirements-warehouse';
interface IProps {
}

export const PackingRequirementsWarehouseHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('packing_requirements');
    const { filter, itemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementPackingRequirementsWarehousesContext()
    const { data, onCreateNewPackReqDraft } = useCreatePackingRequirementsgWarehousesContext();
    const divRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isCreateOrUpdate || itemUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate, itemUpdate])

    const onSaveCreate = () => {
        setCreateOrUpdate(true)
        onCreateNewPackReqDraft();
    }
    return (
        <div>
            {!isCreateOrUpdate &&
                <div className='h-12 px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('header_title')}</span>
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
                            {checkPermission(GroupCodeKey.request_packing_lists)?.find(x => x === PermissionShortKey.add) &&
                                <ButtonBase
                                    iconLeft='add-outline'
                                    label={t('create') || ''}
                                    size='xs'
                                    onClick={() => onSaveCreate()}
                                    template='ActionBlueOutline'
                                />
                            }
                        </div>
                    }
                </div>
            }
            <CreatePackingRequirementsWareHousesContextProvider>
                <CollapseExtend isOpen={!!isCreateOrUpdate}>
                    <div ref={divRef}>
                        <CreatePackingRequirementsWarehouseContainer />
                    </div>
                </CollapseExtend>
            </CreatePackingRequirementsWareHousesContextProvider>
        </div>
    );
});
