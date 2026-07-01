import { StatusAdvance } from "core-assets";
import { CONTRACT_TEMPLATE_TYPE, ContractTemplateModel } from "core-model";
import { ContractTemplateContext, ContractTemplateContextType, ContractTemplateProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemContract } from "../../components/contract-template/item-contract-template";
import { ContractTemplateFilterDefaultContainer } from "./contract-template-filter-default";
interface IProps {
    type: CONTRACT_TEMPLATE_TYPE;
}
export const ListContractTemplate = observer(({ type }: IProps) => {
    const [t, i18n, ready] = useTranslation('contract-template');
    const dataSort = [
        {
            key: '-' + StatusAdvance.created_at,
            label: t('ascName') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('decsName') || ''
        }
    ];

    return (
        <ContractTemplateProvider type={type}>
            <BaseList2<ContractTemplateModel, ContractTemplateContextType>
                //filter={<ShippingFilterContainer/>}
                filter={null}
                filterDefault={<ContractTemplateFilterDefaultContainer context={ContractTemplateContext} />}
                // header={<AddressPOSHeaderContainer context={AddressPOSContext} />}
                // create={<AddressPOSCreateContainer context={AddressPOSContext} />}
                renderItem={(item, index) => <ItemContract key={index} index={index} item={item} context={ContractTemplateContext} />}
                context={ContractTemplateContext}
                label={t('label') || ''}
                dataSort={dataSort}
            />
        </ContractTemplateProvider>
    );
})