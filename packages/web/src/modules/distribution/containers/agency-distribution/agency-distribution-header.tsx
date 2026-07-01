import { CreateAgencyDistributionContextProvider, useManagementAgencyDistributionContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "src/based/components/common";
import { CollapseExtend } from "src/based/components/custom";
import { CreateAgencyDistribution } from "./create-agency-distribution/create-agency-distribution";

export const AgencyDistributionHeaderContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('distribution-agency');
    const { filter, itemUpdate, isCreateOrUpdate, setCreateOrUpdate } = useManagementAgencyDistributionContext();
    const divRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isCreateOrUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate])

    return (
        <div className="flex flex-col w-full">
            {!isCreateOrUpdate &&
                <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('header')}</span>
                    <ButtonBase
                        iconLeft='add-outline'
                        label={t('create') || ''}
                        size='xs'
                        onClick={() => setCreateOrUpdate(true)}
                        template='ActionBlueOutline'
                    />
                </div>
            }
            <CollapseExtend isOpen={!!isCreateOrUpdate}>
                <div className="w-full h-full overflow-y-auto" ref={divRef}>
                    <CreateAgencyDistributionContextProvider >
                        <CreateAgencyDistribution />
                    </CreateAgencyDistributionContextProvider>
                </div>
            </CollapseExtend>
        </div>
    );
})