import { StatusAdvance } from "core-assets";
import { FilterManageRoleType, ManageRoleContext, ManageRoleProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemRole } from "../components/manage-role/item-role";
import { RoleCreateContainer } from "../containers/manage-role/manage-role-create-container";
import { ManageRoleFilterDefault } from "../containers/manage-role/manage-role-default-filter";
import { ManageRoleHeader } from "../containers/manage-role/manage-role-header";

export const ManageRoleScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('manage-role');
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
        <ManageRoleProvider>
            <BaseList2<any, FilterManageRoleType>
                filterDefault={<ManageRoleFilterDefault context={ManageRoleContext} />}
                header={<ManageRoleHeader context={ManageRoleContext} />}
                create={<RoleCreateContainer context={ManageRoleContext} />}
                renderItem={(item, index) => <ItemRole item={item} context={ManageRoleContext} key={index} />}
                context={ManageRoleContext}
                label={t('role') || ''}
                dataSort={dataSort}
                deleteMulti={false}
            />
        </ManageRoleProvider>
    )
})