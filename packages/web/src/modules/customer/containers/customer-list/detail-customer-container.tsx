import { Modal, Spin } from "antd";
import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { LeadLevelStatus } from "core-model";
import { useCallDataHook, useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useBlocker } from "react-router-dom";
import { LevelContact } from "src/modules/sale/components/detail-contact/level-contact";
import { HistoryContactCustomerContainer } from "src/modules/sale/containers/care-contact/history-contact-customer-container";
import { Toast } from "web-components";
import { DetailCustomerHeader } from "../../components/customers/detail-customer/detail-customer-header";
import { InforCustomer } from "./detail-customer/infor-customer";
import { TabCareCustomer } from "./detail-customer/tab-care-customer";
const { confirm } = Modal;

interface IProps {
  context: any;
}

export const DetailCustomerContainer = observer((props: IProps) => {
  const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
  const { detail, onUpdateLevelCustomer, getDetail, loading, loadingTracker } = useContactDetailContext();
  const [activeTab, setActiveTab] = useState<string>("1");

  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<HTMLDivElement[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrollingByClick = useRef(false);

  const { toContact } = useCallDataHook()

  const whenToBlock = useCallback(() => toContact?.id === detail?.id, [toContact, detail]);
  let blocker = useBlocker(whenToBlock);

  useEffect(() => {
    if (blocker.state === "blocked") {
      Toast(t("in_calling_can_close"), "warning");
      // if (window.confirm("Bạn đang thực hiện gọi điện. Không thể rời khỏi màn hình này")) {
      //   console.log("User wants to leave");
      //   // setTimeout(() => {
      //   blocker.proceed();
      //   // }, 0);
      // } else {
      //   console.log("User wants to stay");
      //   blocker.reset();
      // }
    }
  }, [blocker]);

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      if (toContact?.id === detail?.id) {
        event.preventDefault();
        event.returnValue = ''; // Hiển thị cảnh báo mặc định của trình duyệt khi reload
      }
    };
    // Thêm sự kiện khi component mount
    window.addEventListener('beforeunload', handleBeforeUnload);
    // Cleanup sự kiện khi component unmount
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [toContact, detail]);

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
      let res = await onUpdateLevelCustomer(item.id!)
      if (res.status) {
        Toast(res.message || "", 'success')
      } else {
        Toast(res.message || "", 'error')
      }
    } catch (error) {
      console.warn(error)
    }
  }


  const onRefresh = useCallback(({ id }) => {
    if (String(detail?.id) == String(id))
      getDetail(String(detail?.id))
  }, [detail?.id])

  useEffect(() => {
    window.eventEmiter.on('refreshDetail', onRefresh)
    return () => {
      window.eventEmiter.off('refreshDetail', onRefresh)
    }
  }, [detail?.id]);


  return (
    <div className='relative w-full h-full flex flex-col'>
      <DetailCustomerHeader lineRef={lineRef} scrollToSection={scrollToSection} />
      <div ref={containerRef} className='overflow-y-auto w-full h-full flex flex-col scroll-smooth' style={{ minHeight: 0 }}>
        <div ref={el => el && (sectionRefs.current[1] = el)} id="section1">
          <InforCustomer context={props.context} />
          <div className="h-6 flex-none" />
        </div>
        <div ref={el => el && (sectionRefs.current[2] = el)} id="section2">
          <LevelContact title={t('tracking') || ''} onUpdateLevel={onUpdateLevel} loading={!loading && loadingTracker} />
          <div className="h-6 flex-none" />
        </div>
        <div ref={el => el && (sectionRefs.current[3] = el)} id="section3">
          <TabCareCustomer setActiveTab={setActiveTab} activeTab={activeTab} />
          <div className="h-6 flex-none" />
        </div>
        <div ref={el => el && (sectionRefs.current[4] = el)} id="section4">
          {checkPermission(GroupCodeKey.care)?.find(x => x === PermissionShortKey.list) &&
            <HistoryContactCustomerContainer id={detail?.id} />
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
