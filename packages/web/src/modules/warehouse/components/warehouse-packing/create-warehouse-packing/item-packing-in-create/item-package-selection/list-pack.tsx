import { useCreatePackingWarehousesContext } from "core-modules";
import { PackingPackageModel, SaleOrderItemExtend } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { ItemPack } from "./item-pack";



interface IListProps {
    orderId?: number;
    itemAdd: SaleOrderItemExtend;
    onSelect: (item: PackingPackageModel) => void;
    packSelect?: PackingPackageModel;
    onSelectDetail: (item: PackingPackageModel) => void;
    onEditConfig: (pack) => void;
}
export const ListPack = observer(({ orderId, itemAdd, onSelect, packSelect, onSelectDetail, onEditConfig }: IListProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data } = useCreatePackingWarehousesContext()
    let totalPack = data.data_package?.filter(x => x.order_id === orderId);

    return <div className="flex flex-col overflow-y-auto h-[250px]">
        {totalPack.map((pack, index) =>
            <ItemPack key={index} pack={pack} itemAdd={itemAdd} onSelect={() => onSelect(pack)}
                selected={packSelect?.code === pack?.code}
                onSelectDetail={() => onSelectDetail(pack)}
                onEditConfig={() => onEditConfig(pack)}
            />
        )}
        {totalPack.length === 0 &&
            <div className="flex flex-col items-center justify-center h-40">
                <IconBase icon="product-outline" size={40} />
                <span>{t("no_pack")}</span>
            </div>
        }
    </div>
})