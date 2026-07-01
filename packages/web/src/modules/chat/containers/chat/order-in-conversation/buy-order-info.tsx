

import { ORDER_TYPE } from "core-model";
import { CreateOrderProductContextProvider, ManagerStateOrderContextProvider, ProductListingsContext, ProductListingsProvider, useManagerStateOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { HeaderOrder } from "src/modules/sale/components/create-order/header-order";
import { CartInOrder } from "src/modules/sale/containers/care-contact/create-orders/cart";
import { CreateOrder } from "src/modules/sale/containers/care-contact/create-orders/create-order";
import { CreateOrderSuccess } from "src/modules/sale/containers/care-contact/create-orders/create-order-success";
import { ListProductContainer } from "src/modules/sale/containers/care-contact/create-orders/list-product";
import { Wishlist } from "src/modules/sale/containers/care-contact/create-orders/wishlist";

interface IProps {
    initType?: string;
}

export const BuyOrderInfo = observer(({ initType }: IProps) => {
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

    return <CreateOrderProductContextProvider type={ORDER_TYPE.TYPE_CHAT}>
        <ProductListingsProvider has_price={1}>
            <div className="w-full h-full flex flex-col bg-gray-25" style={{ minHeight: 0 }}>
                <HeaderOrder contextProduct={contextProduct} isChat={true} />
                {renderContent()}
            </div>
        </ProductListingsProvider>
    </CreateOrderProductContextProvider>
})