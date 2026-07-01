import { SHIPPING_INTERGRATE } from "core-model";
import { PackageTransportModelExtend, ShippingPartnerExtend } from "core-server";
import { observer } from "mobx-react";
import { InputCellAutoMatic } from "./automatic-cell";
import { InputCellManual } from "./manually-cell";


interface Iprops {
    shippingPartner: ShippingPartnerExtend
    packageItem: PackageTransportModelExtend
    index: number
}

export const InputCell = observer(({ shippingPartner, packageItem, index }: Iprops) => {
    return (
        <div>
            {(shippingPartner.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED) &&
                <InputCellAutoMatic
                    shippingPartner={shippingPartner}
                    packageItem={packageItem}
                />}
            {(shippingPartner.is_integrated == SHIPPING_INTERGRATE.NOT_INTERGRATED) &&
                <InputCellManual
                    shippingPartner={shippingPartner}
                    packageItem={packageItem}
                    index={index}
                />}
        </div>
    )
})
