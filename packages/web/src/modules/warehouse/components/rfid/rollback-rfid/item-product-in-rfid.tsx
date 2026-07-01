import { useRollbackRFIDContext } from "core-modules"
import { useCoreStores } from "core-store"
import { ProductRFIDExtent } from "core/src/based/servers/params/allocation-rfid.param"
import { observer } from "mobx-react"
import Barcode from "react-barcode"
import { Colors } from "web-assets"
import { IconBase, ImageView } from "web-components"
interface IProps {
    product: ProductRFIDExtent
}
export const ItemProductInRFID = observer(({ product }: IProps) => {
    const { sessionStore } = useCoreStores();
    const { data } = useRollbackRFIDContext()

    const renderItemQty = (qty, index) => {
        let qtyExport = product.qtyExport?.find(x => x.counting_unit_id === qty.counting_unit_id);
        console.log('qtyExport', qtyExport)
        return <div key={index} className="flex flex-row space-x-2">
            <input className="w-14 focus:outline-none border-b text-right"
                placeholder="0"
                value={qtyExport?.qty || ""}
                onChange={(e) => {
                    let qtyExport = product.qtyExport?.find(x => x.counting_unit_id === qty.counting_unit_id);
                    if (qtyExport) {
                        qtyExport.qty = parseInt(e.target.value);
                    }
                }}
            />
            <span>/{qty.qty} {qty.counting_unit_name}</span>
        </div>
    }

    const renderQty = () => {
        let qtyInWarehouse = product.qty?.find(x => x.warehouse_id === sessionStore.warehouse_working.id);
        if (qtyInWarehouse?.qty_detail.available.length == 0) return <div />
        return <div>
            {qtyInWarehouse?.qty_detail.available.map((qty, index) =>
                renderItemQty(qty, index)
            )}
        </div>
    }

    const onDelete = () => {
        data.products = data.products?.filter(p => p.id !== product.id);
    }

    return <div className="flex flex-row items-center space-x-2 px-3 border-b py-2">
        <div className="flex flex-row w-[60%]">
            <div className="w-[72px] h-[40px]">
                {product?.image_ids && product?.image_ids?.length > 0 &&
                    <ImageView id={product?.image_ids[0]} className="w-[72px] h-[40px] object-cover" />
                }
            </div>
            <div className="flex flex-col">
                <span className="font-medium">{product?.name}</span>
                <span className="text-gray-700 text-lxs">SKU: {product?.sku}</span>
            </div>
        </div>
        <div className="flex flex-row w-[40%]">
            <div className="flex flex-col space-y-1 w-1/3">
                <Barcode
                    value={product.barcode || ""}
                    displayValue={false}
                    width={1}
                    height={30}
                    margin={0}
                />
                <span className="text-gray-700 text-lxs">{product.barcode}</span>
            </div>
            <div className="w-1/3">
                {renderQty()}
            </div>
            <div className="w-1/3 flex justify-end">
                <button onClick={onDelete}>
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>
        </div>
    </div>
})