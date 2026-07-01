import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { DetailOrderWarehouseScreen } from 'src/modules/warehouse/screens/detail-order-warehouse-screen';
import { dataSubMenu } from 'web-common';
import { ManageVendorScreen } from '../product/screens/manage_vendor';
import { DetailExportWarehouseScreen } from './screens/detail-export-warehouse';
import { DetailImportWarehouseScreen } from './screens/detail-import-warehouse';
import { DetailRequestPackingScreen } from './screens/detail-request-packing';
import { DetailRequestTransferScreen } from './screens/detail-request-transfer';
import { DetailVendorScreen } from './screens/detail-vendor-screen';
import { DetailWarehousePackingScreen } from './screens/detail-warehouse-packing';
import { ExportWarehouseScreen } from './screens/export-warehouse';
import { ImportWarehouseScreen } from "./screens/import-warehouse";
import { InventoryScreen } from './screens/inventory';
import { PackagesWarehosueScreen } from './screens/packages-warehouse-screen';
import { ProcessingOrderScreen } from './screens/processing-orders';
import { ProductsInWarehouseScreen } from './screens/products-in-warehouse';
import { TagRFID } from './screens/tag-rfid';
import { TransferScreen } from './screens/transfer';
import { WarehouseScreen } from './screens/warehouse';
import { ApprovePackingReqSreen } from './screens/warehouse-approve-packing-req';
import { ApproveReqTransferSreen } from './screens/warehouse-approve-req-transfer';
import { WarehouseLocationManagement } from './screens/warehouse-location-management';
import { WarehouseOrderScreen } from './screens/warehouse-order';
import { WarehousePackagingTemplateManagement } from './screens/warehouse-packaging-template-management';
import { WarehousePackingScreen } from './screens/warehouse-packing';
import { PackingRequirementsSreen } from './screens/warehouse-packing-requirements';
interface IProps {
    // path: string;
}

export const WarehouseRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    const { sessionStore } = useCoreStores();
    useEffect(() => {
        let arr = location.pathname.split('/');
        if (arr.length === 2) {
            let dataMenuWarehouse = dataSubMenu.filter(x => x.parent === arr[1]);
            let dataMenuPermission = sessionStore.role_info?.menus;
            if (dataMenuPermission && dataMenuPermission?.length > 0) {
                if (dataMenuPermission.find(x => x === "products_in_warehouse")) {
                    navigator('/warehouses/products_in_warehouse')
                } else {
                    let menuNavigate = "";
                    for (let index = 0; index < dataMenuWarehouse.length; index++) {
                        const element = dataMenuWarehouse[index];
                        if (dataMenuPermission?.find(x => x === element.route)) {
                            menuNavigate = element.route;
                            break;
                        }
                    }
                    navigator(`/warehouses/${menuNavigate}`)
                }
            }
        }
    }, [location])

    return (
        <Routes>
            <Route path='products_in_warehouse' element={<ProductsInWarehouseScreen />}></Route>
            <Route path='/list' element={<WarehouseScreen />}></Route>
            <Route path='import/*'>
                <Route index element={<ImportWarehouseScreen />} />
                <Route path=':id' element={<DetailImportWarehouseScreen />} />
            </Route>
            <Route path='export/*'>
                <Route index element={<ExportWarehouseScreen />} />
                <Route path=":id" element={<DetailExportWarehouseScreen />} />
            </Route>
            <Route path='create_order' element={<WarehouseOrderScreen />}></Route>
            <Route path='packing/*'>
                <Route index element={<WarehousePackingScreen />} />
                <Route path=':id' element={<DetailWarehousePackingScreen />} />
            </Route>
            <Route path='manager_location' element={<WarehouseLocationManagement />}></Route>

            <Route path='check' element={<InventoryScreen />}></Route>
            <Route path='transfer/*'>
                <Route index element={<TransferScreen />} />
                <Route path=':id' element={<DetailRequestTransferScreen />} />
            </Route>
            <Route path="order_processing"  >
                <Route index element={<ProcessingOrderScreen />} />
                <Route path=":id" element={<DetailOrderWarehouseScreen />} />
            </Route>
            <Route path="manage_vendor" >
                <Route index element={<ManageVendorScreen />} />
                <Route path=":id" element={<DetailVendorScreen />} />
            </Route>

            <Route path='manager_packaging' element={<WarehousePackagingTemplateManagement />} />
            <Route path='packing_repuirements/*'>
                <Route index element={<PackingRequirementsSreen />} />
                <Route path=':id' element={<DetailRequestPackingScreen />} />
            </Route>
            <Route path='approve_packing_request/*'>
                <Route index element={<ApprovePackingReqSreen />} />
                <Route path=':id' element={<DetailRequestPackingScreen />} />
            </Route>
            <Route path='approve_request_transfer/*'>
                <Route index element={<ApproveReqTransferSreen />} />
                <Route path=':id' element={<DetailRequestTransferScreen />} />
            </Route>
            <Route path='package_lists' element={<PackagesWarehosueScreen />}></Route>
            <Route path='tag_rfid' element={<TagRFID />} />
        </Routes>
    );
});
