import { PackingOrderExtends, PackingPackageModel, SaleOrderItemExtend } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { AddPackList } from "./item-package-selection/add-pack-list";
import { ConfigPack } from "./item-package-selection/config-pack";
import { DetailPack } from "./item-package-selection/detail-pack";
interface IProps {
    item: SaleOrderItemExtend;
    order: PackingOrderExtends;
    onClose: () => void;
    flag: number;
}
export const PackageSelection = observer(({ item, onClose, order, flag }: IProps) => {
    const [detailPack, setDetailPack] = useState<PackingPackageModel>()
    const [packConfig, setPackConfig] = useState<PackingPackageModel>()

    useEffect(() => {
        setDetailPack(undefined);
        setPackConfig(undefined)
    }, [flag])

    const onSelectDetail = (pack) => {
        setDetailPack(pack)
    }

    return <div className="w-[460px] relative bg-white border shadow rounded flex-col justify-center items-start">
        {!packConfig && detailPack &&
            <DetailPack
                item={item}
                onClose={onClose}
                order={order}
                flag={flag}
                onSelectDetail={onSelectDetail}
                detailPack={detailPack}
                onEditConfig={(pack) => setPackConfig(pack)}
            />
        }
        {!packConfig && !detailPack &&
            <AddPackList item={item}
                onClose={onClose}
                order={order}
                flag={flag}
                onSelectDetail={onSelectDetail}
                onEditConfig={(pack) => setPackConfig(pack)}
            />
        }
        {packConfig &&
            <ConfigPack
                item={item}
                onClose={onClose}
                order={order}
                flag={flag}
                onBack={() => setPackConfig(undefined)}
                packConfig={packConfig}
            />
        }
    </div>
})
