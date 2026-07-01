import { CreateModalProcessOrderProvider, ListWareHouseModalProvider, ManagementProcessOrderProvider, ProcessingDetailOrderV3Provider, useProcessingDetailOrderV3Context } from "core-modules";
import { VIEW_ORDER_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { PaymentDetailOrder } from "src/modules/sale/containers/detail-order/payment-detail-order/payment-detail-order";
import { TaskListOrderDetail } from "src/modules/sale/containers/detail-order/task-list-order-detail";
import { hideLoading, showLoading } from "web-common";
import { DebtOrderDetail } from "../containers/detail-order/deb-order-detail";
import { HandoverHistoryOrderDetail } from "../containers/detail-order/handover-history-order-detail/handover-history-order-detail";
import { HeaderDetailOrder } from "../containers/detail-order/header";
import { InfoContract } from "../containers/detail-order/info-contract";
import { InfoCustomer } from "../containers/detail-order/info-customer";
import { InfoExportVAT } from "../containers/detail-order/info-export-vat";
import { InfoOrder } from "../containers/detail-order/info-order";
import { InfoPacking } from "../containers/detail-order/info-packing";
import { InfoProduct } from "../containers/detail-order/info-product";
import { InfoProductSeviceBill } from "../containers/detail-order/info-product-sevice-bill";
import { InfoTransport } from "../containers/detail-order/info-transport";
export const DetailOrderScreen = () => {
  const params = useParams();
  return (
    <ManagementProcessOrderProvider>
      <ProcessingDetailOrderV3Provider id={params.id || ""} viewType={VIEW_ORDER_TYPE.PROCESSING_ORDER}>
        <CreateModalProcessOrderProvider id={params.id} >
          <DetailOrder />
        </CreateModalProcessOrderProvider>
      </ProcessingDetailOrderV3Provider>
    </ManagementProcessOrderProvider>
  );
}
const DetailOrder = observer(() => {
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
    <HeaderDetailOrder isShowTaskHeading={isShowTaskHeading} />
    <div className="p-3 gap-x-3 w-full flex flex-row ">
      <div className="w-full flex flex-col">
        <InfoOrder />
        {/* <OrderInformation /> */}
        <InfoCustomer />
        <InfoExportVAT />
        <DebtOrderDetail />
        <PaymentDetailOrder />
        <InfoTransport />
        <InfoPacking orderId={Number(data?.id)} />
      </div>
      <div className="w-[414px] h-full sticky top-[60px]">
        {/* <InfoApprove />*/}
        <ListWareHouseModalProvider items={[data!]}>
          <TaskListOrderDetail data={data} divRef={targetRef} />
        </ListWareHouseModalProvider>
        <HandoverHistoryOrderDetail />
      </div>
    </div>
    <div className="px-3 pb-3">
      <InfoProduct />
      <InfoProductSeviceBill orderId={data?.id} />
      <InfoContract />
    </div>
  </div>

})
