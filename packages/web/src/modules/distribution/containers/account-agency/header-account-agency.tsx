import { CreateAccountAgencyContextProvider, ListAccountAgencyContext, ListAccountAgencyContextType, useListAccountAgencyContext } from "core-modules";
import { observer } from "mobx-react"
import { useContext, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "src/based/components/common";
import { CollapseExtend } from "src/based/components/custom";
import { AccountAgencyCreateContainer } from "./create-account-agency/create-account-agency";

interface IProps {
    context: any;
}
export const AccountAgencyHeaderContainer = observer(({
    context
}: IProps) => {
    const [t, i18n, ready] = useTranslation('distribution-account-agency');
    const { filter, itemUpdate, isCreate, setCreate } = useContext(context) as ListAccountAgencyContextType;
    const divRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isCreate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreate])

    return (
        <div className="flex flex-col w-full">
            {!isCreate &&
                <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('header')}</span>
                    <ButtonBase
                        iconLeft='add-outline'
                        label={t('add_account') || ''}
                        size='xs'
                        onClick={() => setCreate(true)}
                        template='ActionBlueOutline'
                    />
                </div>
            }
        </div>
    );
})