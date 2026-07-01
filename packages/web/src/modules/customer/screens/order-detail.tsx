import { CustomerOrderDetailProvider } from "core-modules";
import { useParams } from "react-router-dom";
import { OrderDetailHeader } from "../components/orders/order-detail/order-detail-header";
import { BillsInOrder } from "../containers/order-detail/bills-in-order";
import { CustomerProductItem } from "../containers/order-detail/customer-product-item";
import { FooterInOrder } from "../containers/order-detail/footer-in-order";
import { InfoOrderDetail } from "../containers/order-detail/info-order";

export const OrderDetailScreen = () => {
    const params = useParams();
    return (
        <CustomerOrderDetailProvider id={params.id || ""}>
            <div className="relative w-full h-full flex flex-col ">
                <div className="overflow-y-auto flex flex-col w-full h-full ">
                    <OrderDetailHeader />
                    <InfoOrderDetail />
                    <CustomerProductItem />
                    <BillsInOrder />
                </div>
                <FooterInOrder />
                
            </div>
        </CustomerOrderDetailProvider>
    );
}
