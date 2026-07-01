import { ORDER_TYPE } from "core-model";
import { CustomerCreateOrderProductContextProvider, ManagerStateOrderContextProvider, ProductListingsContext, ProductListingsProvider, useManagerStateOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { HeaderOrder } from "./tab-order/create-order/header-order";
import { CartInOrder } from "./tab-order/tab-item/cart";
import { CreateOrder } from "./tab-order/tab-item/create-order";
import { CreateOrderSuccess } from "./tab-order/tab-item/create-order-success";
import { ListProductContainer } from "./tab-order/tab-item/list-product";
import { Wishlist } from "./tab-order/tab-item/wishlist";
interface IProps {
    initType?: string;
}

export const CreateOrderTab = observer(({ initType }: IProps) => {
    return <ManagerStateOrderContextProvider initType={initType}>
        <OrderTabContainer />
    </ManagerStateOrderContextProvider>

})

const OrderTabContainer = observer(() => {
    const { type } = useManagerStateOrderContext();
    let contextProduct = ProductListingsContext;
    const renderContent = () => {
        switch (type) {
            case "product_list":
                return <ListProductContainer contextProduct={contextProduct} />;
            case "cart":
                return <CartInOrder />;
            case "wishlist":
                return <Wishlist />;
            case "create_order":
                return <CreateOrder />;
            case "create_order_success":
                return <CreateOrderSuccess />;

            default:
                return null;
        }
    }

    return <CustomerCreateOrderProductContextProvider type={ORDER_TYPE.TYPE_TELESALES}>
        <ProductListingsProvider has_price={1}>
            <div className="w-full h-full flex flex-col bg-gray-25" style={{ minHeight: 0 }}>
                <HeaderOrder contextProduct={contextProduct} />
                {renderContent()}
            </div>
        </ProductListingsProvider>
    </CustomerCreateOrderProductContextProvider>
})