import classNames from "classnames";
import { useSaleOrdersContext } from "core-modules";
import { VIEW_ORDER_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { PaymentOrderDetail } from "src/modules/sale/components/orders-detail/payment-order-detail/payment-order-detail";
import { ProductInOrder } from "src/modules/sale/components/orders-detail/product-in-order";
import { Colors } from "web-assets";
import { IconBase, Loading } from "web-components";
import { CustomerDebtOrderDetail } from "../components/orders-detail/customer-debt-order-detail";
import { OrderInformation } from "../components/orders-detail/order-information";
import { TransportOrderDetailContainer } from "../components/orders-detail/transport-order-detail/transport-order-detail-container";
import { WarehouseHandlingCoordination } from "../components/orders-detail/warehouse-handling-coordination/warehouse-handling-coordination";
import { WarehouseHandling } from "../components/orders-detail/warehouse-handling/warehouse-handling";

interface IProps {
  isDetailScreen?: boolean;
  id?: Number | String;
}

// Layout chi tiết đơn hàng cho sale và cho phê duyệt đơn hàng
export const SaleOrdersDetail = observer(({ isDetailScreen, id }: IProps) => {
  const { itemView, setViewDetail, isFetchingDetail, viewType, onViewLayout } = useSaleOrdersContext();
  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<HTMLDivElement[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [tabs, setTabs] = useState<any[]>([]);
  // Sử dụng ref để lưu cờ ngăn ngừa gọi handleScroll khi click scrollToSection
  const isScrollingByClick = useRef(false);

  useMemo(() => {
    if (viewType === VIEW_ORDER_TYPE.APPROVE_ORDER) {
      setTabs([
        { id: 1, value: 'infor-outline', key: 'section0' },
        { id: 2, value: 'debt-outline', key: 'section1' },
        { id: 3, value: 'product-outline', key: 'section2' },
        { id: 7, value: 'paymentmethod-outline', key: 'section6' },
      ]);
    } else {
      setTabs([
        { id: 1, value: 'infor-outline', key: 'section0' },
        { id: 2, value: 'debt-outline', key: 'section1' },
        { id: 3, value: 'product-outline', key: 'section2' },
        { id: 4, value: 'storehouse-outline', key: 'section3' },
        { id: 5, value: 'producer-outline', key: 'section4' },
        { id: 6, value: 'delivery-outline', key: 'section5' },
        { id: 7, value: 'paymentmethod-outline', key: 'section6' },
      ]);
    }
  }, [viewType]);


  const handleScroll = () => {
    if (isScrollingByClick.current) return;

    if (containerRef.current && lineRef.current) {
      const scrollPosition = containerRef.current.scrollTop + containerRef.current.clientHeight / 2;
      for (let i = 0; i < sectionRefs.current.length; i++) {
        const section = sectionRefs.current[i];
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (scrollPosition >= offsetTop && scrollPosition <= (offsetTop + offsetHeight)) {
            if (lineRef.current) {
              lineRef.current.style.top = `${44 + (i * 36)}px`;
              lineRef.current.style.height = `${28}px`;
            }
            return;
          }
        }
      }
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => {
        container.removeEventListener('scroll', handleScroll);
      };
    }
    return () => { }
  }, []);

  useMemo(async () => {
    if (isDetailScreen && id) {
      await onViewLayout(Number(id))
    }
  }, [isDetailScreen, id])

  const scrollToSection = (index: number) => {
    const section = sectionRefs.current[index];
    if (section) {
      // Đặt cờ khi bắt đầu cuộn bằng cách click vào tab
      isScrollingByClick.current = true;

      section.scrollIntoView({ behavior: 'smooth' });
      if (lineRef.current) {
        lineRef.current.style.top = `${44 + (index * 36)}px`;
        lineRef.current.style.height = `${28}px`;
      }
      setTimeout(() => {
        isScrollingByClick.current = false;
      }, 500); // Delay để đảm bảo cuộn hoàn tất
    }
  };

  return (
    <>
      <div className="flex flex-row w-full h-full border-l border-t relative">
        {!isDetailScreen && <div className="w-10 h-full flex-none flex flex-col items-center border-r border-gray-100 relative">
          <div className="flex w-full flex-col gap-2 text-gray-700">
            <a
              onClick={() => {
                setViewDetail(0);
              }}
              className={classNames("mt-2 h-7 flex items-center justify-center cursor-pointer z-10")}
            >
              <IconBase icon={"arrowright"} size={16} color={Colors.gray[700]} />
            </a>
            {tabs?.map((item, index) => (
              <a
                key={item.key}
                onClick={() => {
                  scrollToSection(index);
                }}
                className={classNames("h-7 flex items-center justify-center cursor-pointer z-10")}
              >
                <IconBase icon={item.value} size={16} color={Colors.gray[700]} />
              </a>
            ))}
            <div
              ref={lineRef}
              style={{
                position: 'absolute',
                top: '44px',
                left: '6px',
                borderRadius: '6px',
                height: '28px',
                width: '28px',
                transition: 'all 0.3s ease-in-out',
                zIndex: 1,
              }}
              className={classNames('bg-blue-100')}
            />
          </div>
        </div>}
        <div ref={containerRef} className={classNames("w-full", {
          "h-full overflow-y-auto scroll-smooth": !isDetailScreen,
        })}>
          <div ref={el => el && (sectionRefs.current[0] = el)} id="section0">
            <OrderInformation />
          </div>
          <div ref={el => el && (sectionRefs.current[1] = el)} id="section1">
            <CustomerDebtOrderDetail orderId={itemView?.id} />
          </div>
          <div ref={el => el && (sectionRefs.current[2] = el)} id="section2">
            <ProductInOrder data={itemView} />
          </div>
          {
            viewType === VIEW_ORDER_TYPE.SALE_ORDER && (
              <>
                <div ref={el => el && (sectionRefs.current[3] = el)} id="section3">
                  <WarehouseHandlingCoordination data={itemView} />
                </div>
                <div ref={el => el && (sectionRefs.current[4] = el)} id="section4">
                  <WarehouseHandling data={itemView} />
                </div>
                <div ref={el => el && (sectionRefs.current[5] = el)} id="section5">
                  <TransportOrderDetailContainer />
                </div>
              </>
            )
          }
          <div ref={el => el && (sectionRefs.current[tabs.length - 1] = el)} id="section6">
            <PaymentOrderDetail data={itemView} />
          </div>
        </div>
        {isFetchingDetail &&
          <div className="absolute top-0 left-0 right-0 bottom-0 w-full h-full flex items-center justify-center bg-white opacity-60">
            <Loading />
          </div>
        }
      </div>
    </>
  );
});
