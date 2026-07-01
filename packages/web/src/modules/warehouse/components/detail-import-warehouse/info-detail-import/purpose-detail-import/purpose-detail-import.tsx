import { useDetailImportWarehousesContext } from "core-modules";
import { IMPORT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { PurposeDefault } from "./purpose-default";
import { PurposeRollBack } from "./purpose-rollback";

interface Iprops {
}


export const PurposeDetailImport = observer((props: Iprops) => {
    const {detail} = useDetailImportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return <div className="">
        {detail.type === IMPORT_TYPE.IMPORT_PERIODICAL &&
            <PurposeDefault  />
        }
        {detail.type === IMPORT_TYPE.IMPORT_ROLLBACK &&
            <PurposeRollBack  />
        }

    </div>
})