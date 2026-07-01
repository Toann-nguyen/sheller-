import { StatusSortContact } from "core-assets";
import { CONTRACTS_TYPE, ContractsModel } from "core-model";
import { ContractsContext, ContractsContextType, ContractsProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemContract } from "../../components/contracts/item-contracts";
import { FilterDefaultContractsContainer } from "./filter-defaul-contracts";

interface IProps {
    type: CONTRACTS_TYPE
}

export const ListContracts = observer(({ type }: IProps) => {
    const [t, i18n, ready] = useTranslation('contracts');
    const dataSort = [
        {
            key: '-' + StatusSortContact.contract_value,
            label: t('hight_to_low') || ''
        },
        {
            key: '+' + StatusSortContact.contract_value,
            label: t('low_to_hight') || ''
        },
        {
            key: '-' + StatusSortContact.created_at,
            label: t('created_at_old') || ''
        },
        {
            key: '+' + StatusSortContact.created_at,
            label: t('created_at_new') || ''
        }
    ];

    return (
        <ContractsProvider type={type}>
            <BaseList2<ContractsModel, ContractsContextType>
                // filter={<WarehouseFilterContainer />}
                filterDefault={<FilterDefaultContractsContainer />}
                // header={<WarehouseHeaderContainer context={ImportWarehouseContext} />}
                // create={}
                context={ContractsContext}
                renderItem={(item, index) => <ItemContract key={index} item={item} />}
                label={t('contracts') || ''}
                dataSort={dataSort}
            />
        </ContractsProvider>
    );
})