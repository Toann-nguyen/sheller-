import { ORDER_TYPE } from "core-model";
import { CreateOrderProductContextProvider, ManagerStateOrderContextProvider, ProductListingsContext, ProductListingsProvider, useManagerStateOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { HeaderOrder } from "src/modules/sale/components/create-order/header-order";
import { CartInOrder } from "./cart";
import { CreateOrder } from "./create-order";
import { CreateOrderSuccess } from "./create-order-success";
import { ListProductContainer } from "./list-product";
import { Wishlist } from "./wishlist";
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

    return <CreateOrderProductContextProvider type={ORDER_TYPE.TYPE_TELESALES}>
        <ProductListingsProvider has_price={1}>
            <div className="w-full h-full flex flex-col bg-gray-25" style={{ minHeight: 0 }}>
                <HeaderOrder contextProduct={contextProduct} />
                {renderContent()}
            </div>
        </ProductListingsProvider>
    </CreateOrderProductContextProvider>
})