import { Modal, Spin } from "antd";
import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { LeadLevelStatus } from "core-model";
import { useContactDetailContext } from "core-modules";
import { CARE_FOR_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { HistoryContactCustomerContainer } from "src/modules/sale/containers/care-contact/history-contact-customer-container";
import { Toast } from "web-components";
import { DetailCustomerHeader } from "../../components/customers/detail-customer/detail-customer-header";
import { TabCareCustomer } from "../customer-list/detail-customer/tab-care-customer";
let { confirm } = Modal;
export const CustomerDetailContent = observer(() => {
  const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
  const { detail, onUpdateLevelContactV2, setActiveIndex, loadingTracker, loading, } = useContactDetailContext();
  const [activeTab, setActiveTab] = useState<string>("1");

  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<HTMLDivElement[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrollingByClick = useRef(false);

  const handleScroll = () => {
    if (isScrollingByClick.current) return;

    const container = containerRef.current;
    const line = lineRef.current;

    if (container && line) {
      const scrollPosition = container.scrollTop + container.clientHeight / 3.5;

      sectionRefs.current.forEach((section, i) => {
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            // Calculate button position
            const buttonWidth = 36; // Adjust this based on your button width
            line.style.left = `${4 + ((i - 1) * buttonWidth)}px`; // Correctly calculate left position
          }
        }
      });
    }
  };

  const scrollToSection = (index: number) => {
    const section = sectionRefs.current[index];
    const line = lineRef.current;

    if (section) {
      isScrollingByClick.current = true;
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });

      if (line) {
        const buttonWidth = 36; // Adjust this based on your button size
        line.style.left = `${4 + ((index - 1) * buttonWidth)}px`; // Update left position based on index
      }

      setTimeout(() => {
        isScrollingByClick.current = false;
      }, 500);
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
  const onUpdateLevel = async (item, index) => {
    confirm({
      title: t("title_confirm_change_level"),
      content: t('confirm_change_level'),
      onOk() {
        onActionUpdateLevel(item, index)
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  }

  const onActionUpdateLevel = async (item: LeadLevelStatus, index) => {
    try {
      let res = await onUpdateLevelContactV2(item.id!)
      if (res.status) {
        Toast(res.message || "", 'success')
      } else {
        Toast(res.message || "", 'error')
      }
    } catch (error) {
      console.warn(error)
    }
  }
  return (
    <div className='relative w-full h-full flex flex-col'>
      <DetailCustomerHeader lineRef={lineRef} scrollToSection={scrollToSection} />
      <div className='overflow-y-auto w-full h-full flex flex-col' style={{ minHeight: 0 }}>
        <div ref={el => el && (sectionRefs.current[2] = el)} id="section2">
          <TabCareCustomer setActiveTab={setActiveTab} activeTab={activeTab} />
        </div>
        <div ref={el => el && (sectionRefs.current[3] = el)} id="section3">
          {checkPermission(GroupCodeKey.care)?.find(x => x === PermissionShortKey.list) &&
            <HistoryContactCustomerContainer id={detail?.id} care_for_type={CARE_FOR_TYPE.CUSTOMER} />
          }
        </div>
      </div>
      {loading &&
        <div className="w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-50
                                    flex justify-center items-center flex-col"
          style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
          <Spin />
          <span>Loading...</span>
        </div>
      }
    </div>
  );
})
