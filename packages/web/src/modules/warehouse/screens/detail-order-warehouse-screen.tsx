import { AcceptOrderInWarehouseProvider, ListWareHouseModalProvider, ProcessingDetailOrderV3Provider, useProcessingDetailOrderV3Context } from "core-modules";
import { VIEW_ORDER_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { InfoCustomer } from "src/modules/sale/containers/detail-order/info-customer";
import { InfoOrder } from "src/modules/sale/containers/detail-order/info-order";
import { InfoPacking } from "src/modules/sale/containers/detail-order/info-packing";
import { InfoProduct } from "src/modules/sale/containers/detail-order/info-product";
import { InfoProductSeviceBill } from "src/modules/sale/containers/detail-order/info-product-sevice-bill";
import { InfoTransport } from "src/modules/sale/containers/detail-order/info-transport";
import { TaskListOrderDetailWarehouse } from "src/modules/sale/containers/detail-order/task-list-order-detail-warehouse";
import { HeaderOrderDetailWarehouseScreen } from "src/modules/warehouse/containers/process-orders/order-detail/header/header-order-detail-warehouse-screen";
import { hideLoading, showLoading } from "web-common";
export const DetailOrderWarehouseScreen = () => {
  const params = useParams();
  return (
    <ProcessingDetailOrderV3Provider id={params.id || ""} viewType={VIEW_ORDER_TYPE.WAREHOUSE_ORDER}>
      <DetailOrderWarehouse />
    </ProcessingDetailOrderV3Provider>
  );
}
const DetailOrderWarehouse = observer(() => {
  const { data } = useProcessingDetailOrderV3Context();
  const [isShowTaskHeading, setShowTaskHeading] = useState<boolean>(false);

  useEffect(() => {
    showLoading()
    if (data?.id) hideLoading();
  }, [data?.id]);

  const targetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          console.log('Phần tử không còn hiển thị trên màn hình.');
          setShowTaskHeading(true);
        } else {
          setShowTaskHeading(false);
          console.log('Phần tử đang hiển thị.');
        }
      });
    });

    if (targetRef.current) {
      observer.observe(targetRef.current);
    }

    return () => {
      if (targetRef.current) {
        observer.unobserve(targetRef.current);
      }
    };
  }, []);

  return <div className="w-full h-full overflow-y-auto">
    <HeaderOrderDetailWarehouseScreen isShowTaskHeading={isShowTaskHeading} />
    <div className="p-3 gap-x-3 w-full flex flex-row ">
      <div className="w-full flex flex-col">
        <InfoOrder />
        {/* <OrderInformation /> */}
        <InfoCustomer />
        <InfoTransport />
        <InfoPacking orderId={Number(data?.id)} />
      </div>
      <div className="w-[414px] flex-none h-full sticky top-[60px]">
        {/* <InfoApprove />*/}
        <AcceptOrderInWarehouseProvider id={data?.id} >
          <ListWareHouseModalProvider items={[data!]}>
            <TaskListOrderDetailWarehouse data={data  as any} divRef={targetRef} />
          </ListWareHouseModalProvider>
        </AcceptOrderInWarehouseProvider>
      </div>
    </div>
    <div className="px-3 pb-3">
      <InfoProduct />
      <InfoProductSeviceBill orderId={data?.id}/>
    </div>
  </div>

})
