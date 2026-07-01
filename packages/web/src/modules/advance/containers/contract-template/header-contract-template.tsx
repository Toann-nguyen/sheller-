import { StatusFilterOrderProcess } from "core-assets";
import { CreateContractTemplateProvider, ManagementContractTemplateContext, useManagementContractTemplateContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ContactCreateTemplate } from "./create-contract-template";

export const HeaderContractTemplate = observer(() => {
    const [t, i18n, ready] = useTranslation('contract-template');
    const { setCreateOrUpdate, isCreateOrUpdate, itemUpdate } = useManagementContractTemplateContext();
    const items = [
        {
            key: StatusFilterOrderProcess.created_at,
            label: t('created_at'),
        },
        {
            key: StatusFilterOrderProcess.payment_date,
            label: t('payment_date'),
        },
    ];

    const divRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isCreateOrUpdate || itemUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate, itemUpdate])


    return (
        <div className="flex flex-col w-full h-full">
            <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b">
                <span className="text-lg font-medium">{t("title")}</span>
            </div>
            <div className="w-full h-full flex flex-col relative">
                <div className="absolute top-0 left-0 w-full h-full">
                    <CreateContractTemplateProvider context={ManagementContractTemplateContext}>
                        {isCreateOrUpdate && <ContactCreateTemplate />}
                    </CreateContractTemplateProvider>
                </div>
            </div>
        </div>
    );
})