import { PrintBarcodeProductsContext, PrintBarcodeProductsProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { AddProductPrint } from "../components/print-barcode/add-product-print";
import { ItemProductPrint } from "../components/print-barcode/item-product-print";
import { ItemTableHeader } from "../components/print-barcode/item-table-header";
import { PrintBarcodeHeader } from "../components/print-barcode/print-barcode-header";
import { ToolbarProduct } from "../components/print-barcode/toolbar-product";

export const PrintBarcodeProductsScreen = observer(() => {
    const [t] = useTranslation('product', { keyPrefix: 'print_barcode_product' });

    return (
        <PrintBarcodeProductsProvider>
            <BaseListLocal
                header={<PrintBarcodeHeader />}
                context={PrintBarcodeProductsContext}
                renderToolbar={<ToolbarProduct context={PrintBarcodeProductsContext} />}
                headerTable={<ItemTableHeader />}
                renderItem={(item, index) => <ItemProductPrint key={index} index={index} item={item} context={PrintBarcodeProductsContext} />}
                createItem={
                    <AddProductPrint context={PrintBarcodeProductsContext} />
                }
                label={t('product') || ''}
            />
        </PrintBarcodeProductsProvider>
    );
})