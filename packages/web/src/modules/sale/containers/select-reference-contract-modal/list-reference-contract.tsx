import { CONTRACTS_TYPE, ContractsModel } from "core-model";
import { MultipleReferenceContractContext, MultipleReferenceContractContextType, MultipleReferenceContractProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { Colors } from "web-assets";
import { IconBase, ListEmpty } from "web-components";
import { ItemReferenceContract } from "./item-contracts";


interface IProps {
    type: CONTRACTS_TYPE;
}

export const ListReferenceContracts = observer(({ type }: IProps) => {
    const [t, i18n, ready] = useTranslation('contracts');

    return (
        <MultipleReferenceContractProvider type={type}>
            <BaseList2<ContractsModel, MultipleReferenceContractContextType>
                context={MultipleReferenceContractContext}
                renderItem={(item, index) => <ItemReferenceContract
                    key={index}
                    item={item}
                    context={MultipleReferenceContractContext}
                />}
                label={t('contracts') || ''}
                renderEmpty={
                    <ListEmpty
                        icon={<IconBase icon="contract-outline" size="40px" color={Colors.gray[300]} />}
                        title={t('empty_data')}
                    />
                }
                filterDefault={<></>}
            />
        </MultipleReferenceContractProvider>
    );
})