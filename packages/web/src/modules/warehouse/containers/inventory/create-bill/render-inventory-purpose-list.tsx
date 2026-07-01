import { useCreateInventorysContext } from "core-modules";
import { INVENTORY_OPTION_TYPE, INVENTORY_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckByOrderList } from "./check-purpose-lists/order-list";
import { CheckByPositionList } from "./check-purpose-lists/position-list";
import { CheckByTransitBillList } from "./check-purpose-lists/transit-bill-list";

export const RenderInventoryPurposeInfor = observer(() => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const [closeModal, setCloseModal] = useState<boolean>(false)
    const { data } = useCreateInventorysContext()

    return (
        <div className="w-full">
            {data.referece_type == INVENTORY_TYPE.CHECK_PRODUCT && data.option_type == INVENTORY_OPTION_TYPE.BY_POSITION &&
                <CheckByPositionList />
            }
            {data.referece_type == INVENTORY_TYPE.CHECK_ORDER &&
                <CheckByOrderList />
            }
            {data.referece_type == INVENTORY_TYPE.CHECK_TRANSITION &&
                <CheckByTransitBillList />
            }
        </div>
    )
})