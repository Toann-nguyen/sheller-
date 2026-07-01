import { useCallContext, useStateCall } from 'core-modules';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { lazy, Suspense, useEffect } from 'react';
import {
  Navigate,
  Route, Routes, useLocation, useNavigate
} from "react-router-dom";
import { toast } from 'react-toastify';
import { OMEET_EVENT_TYPE, useActionConversation, useVrmWsConnector } from "react-vrm-ws-connector";
import { Colors } from 'web-assets';
import { useActionHookCall } from 'web-common';
import { DefaultLayout, PublicLayout } from "web-components";
import { AppLoader } from "./based/components/custom/app-loader";

const AccountantRoute = lazy(() => import('./modules/accountant/routes').then(m => ({ default: m.AccountantRoute })));
const AdvanceRoute = lazy(() => import('./modules/advance/routes').then(m => ({ default: m.AdvanceRoute })));
const LoginScreen = lazy(() => import("./modules/auth/login").then(m => ({ default: m.LoginScreen })));
const PrivacyScreen = lazy(() => import('./modules/auth/privacy').then(m => ({ default: m.PrivacyScreen })));
const CameraAIRoute = lazy(() => import('./modules/camera-ai/routes').then(m => ({ default: m.CameraAIRoute })));
const CartRoute = lazy(() => import('./modules/cart/routes').then(m => ({ default: m.CartRoute })));
const ChatRoute = lazy(() => import('./modules/chat/routers').then(m => ({ default: m.ChatRoute })));
const CustomerRoute = lazy(() => import('./modules/customer/routes').then(m => ({ default: m.CustomerRoute })));
const DashboardRoute = lazy(() => import('./modules/dashboard/routes').then(m => ({ default: m.DashboardRoute })));
const DistributionRoute = lazy(() => import('./modules/distribution/routes').then(m => ({ default: m.DistributionRoute })));
const EmployeeRoute = lazy(() => import('./modules/employee/routes').then(m => ({ default: m.EmployeeRoute })));
const HomeScreen = lazy(() => import("./modules/home/home").then(m => ({ default: m.HomeScreen })));
const MarketingRoute = lazy(() => import('./modules/marketing/routes').then(m => ({ default: m.MarketingRoute })));
const NotificationRoute = lazy(() => import('./modules/notification/routes').then(m => ({ default: m.NotificationRoute })));
const OrderRoute = lazy(() => import('./modules/order/routes').then(m => ({ default: m.OrderRoute })));
const PaymentsRoute = lazy(() => import('./modules/payments/routes').then(m => ({ default: m.PaymentsRoute })));
const POSScreen = lazy(() => import('./modules/pos/screens/pos').then(m => ({ default: m.POSScreen })));
const ProductRoute = lazy(() => import('./modules/product/routes').then(m => ({ default: m.ProductRoute })));
const ProfileRoute = lazy(() => import('./modules/profile/routes').then(m => ({ default: m.ProfileRoute })));
const RealEstateRoute = lazy(() => import('./modules/real-estate/routes').then(m => ({ default: m.RealEstateRoute })));
const ReportsRoute = lazy(() => import('./modules/report/routes').then(m => ({ default: m.ReportsRoute })));
const SaleRoute = lazy(() => import('./modules/sale/routes').then(m => ({ default: m.SaleRoute })));
const ShippingRoute = lazy(() => import('./modules/shipping/routes').then(m => ({ default: m.ShippingRoute })));
const ErrorPage404 = lazy(() => import('./modules/system/error-page-404').then(m => ({ default: m.ErrorPage404 })));
const ErrorPage500 = lazy(() => import('./modules/system/error-page-500').then(m => ({ default: m.ErrorPage500 })));
const TasksRoute = lazy(() => import('./modules/task/routes').then(m => ({ default: m.TasksRoute })));
const WarehouseRoute = lazy(() => import('./modules/warehouse/routes').then(m => ({ default: m.WarehouseRoute })));

const LayoutWrapper = observer(() => {
  const { sessionStore } = useCoreStores();
  return (
    <Suspense fallback={<AppLoader />}>
      {sessionStore?.session ? <DefaultLayout /> : <PublicLayout />}
    </Suspense>
  );
});

export const RouteApp = observer(() => {
  const { setPhoneActive, setAudioElement, actionState } = useCallContext()
  const { sessionStore } = useCoreStores();
  const [] = useActionHookCall(actionState, setPhoneActive, setAudioElement);
  const { status } = useStateCall();
  let location = useLocation();
  const navigate = useNavigate();

  const { setWsAccessToken, readyState, lastMessage } = useVrmWsConnector();
  const { getDetailConversation } = useActionConversation();

  useEffect(() => {
    if (sessionStore.profile?.token_omeet && readyState == 1) {
      setWsAccessToken(sessionStore.profile?.token_omeet);
    }
  }, [sessionStore.profile?.token_omeet, readyState])


  const notificationEvent = async (lastMessage) => {
    let message = lastMessage[6];
    if (sessionStore.profile?.meet_id === message?.createdBy) {
      return;
    }
    let conversation = await getDetailConversation(lastMessage[1]);
    let user = conversation?.participants?.find(x => x.userId === message?.createdBy);

    return toast(
      (t) => (
        <div onClick={() => {
          navigate('/chat/chat_private?id=' + lastMessage[1]);
          t.closeToast && t.closeToast();
        }}
          className="flex flex-col space-y-1 cursor-pointer">
          <span className="text-lg font-medium">{user?.name}</span>
          <span className="">{message?.payload?.content}</span>
        </div>
      ),
      {
        position: 'top-right',
        autoClose: 3000,
        style: {
          backgroundColor: "#fff",
          color: Colors.gray[700]
        },
        closeButton: false,
      }
    );
  }


  useEffect(() => {
    if (lastMessage) {
      if (lastMessage.length > 6 && lastMessage[0] === OMEET_EVENT_TYPE.CMSG && lastMessage[4] === OMEET_EVENT_TYPE.NEW_MESSAGE
        && !location.pathname.includes('chat_private')
      ) {
        notificationEvent(lastMessage)
      }
    }
  }, [lastMessage, location.pathname])

  // const [playing, toggle] = useAudio("/audio/nhac_cho_2.mp3");
  // const [playing2, toggleBusy] = useAudio("/audio/ringtone_busy.mp3");

  // useEffect(() => {
  //     let audio = document.getElementById('remoteAudio') as HTMLAudioElement;
  //     if (actionState?.statusCall === CallStatus.INITIAL || actionState?.statusCall === CallStatus.CREATED || actionState?.statusCall === CallStatus.RINGRING) {
  //         toggle(true)
  //         audio.pause();
  //     } else {
  //         toggle(false)
  //         audio.play();
  //     }
  //     if (actionState?.statusCall === CallStatus.REJECTING) {
  //         toggleBusy(true)
  //         setTimeout(() => {
  //             toggleBusy(false)
  //         }, 5000)
  //     }
  // }, [actionState?.statusCall])

  // useEffect(() => {
  //     if (cacheService.phone_default) {
  //         setPhoneActive(cacheService.phone_default)
  //         setAudioElement(document.getElementById('remoteAudio') as HTMLAudioElement)
  //     }
  // }, [cacheService.phone_default])

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      if (!status) return;
      event.preventDefault();
      event.returnValue = ''; // This is for older browsers to display a prompt

      // Display a confirmation dialog
      const message = 'Are you sure you want to reload? Your unsaved changes may be lost.';
      event.returnValue = message; // Modern browsers use this message in the prompt
      return message; // Older browsers need the return value to display the prompt
    };

    // Add the event listener to warn before reload
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      // Clean up the event listener when the component unmounts
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [status]);

  useEffect(() => {
    if (location.pathname.includes('login')
      || location.pathname.includes('privacy')
      || location.pathname.includes("dashboard")) {
      return;
    }
    if (window.location.href.lastIndexOf('#_=_') > 0) {
      let newUrl = window.location.href.replace('#_=_', "");
      window.location.replace(newUrl);
      return
    }
    if (sessionStore.role_info && location.pathname) {
      let array = location.pathname.split("/");
      if (array[array.length - 1] === '') {
        return;
      }
      if (!isNaN(Number(array[array.length - 1])) && sessionStore.role_info.menus?.find(x => x === array[array.length - 2])) {
        return;
      }
      if (!sessionStore.role_info.menus?.find(x => x === array[1])) {
        navigate("/404");
      }
    }
  }, [location.pathname, sessionStore.role_info])

  return (
    <Routes>
      <Route
        path="/pos"
        element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <POSScreen />
            </RequireAuth>
          </Suspense>
        }
      />
      <Route
        element={<LayoutWrapper />}
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={
          <Suspense fallback={<AppLoader />}>
            <SkipAuth>
              <LoginScreen />
            </SkipAuth>
          </Suspense>
        }
        />
        <Route path="/privacy" element={
          <Suspense fallback={<AppLoader />}>
            <SkipAuth>
              <PrivacyScreen />
            </SkipAuth>
          </Suspense>
        }
        />
        <Route
          path="/home"
          element={
            <Suspense fallback={<AppLoader />}>
              <RequireAuth>
                <HomeScreen />
              </RequireAuth>
            </Suspense>
          }
        />
        <Route path='dashboard/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <DashboardRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='marketings/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <MarketingRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='sale/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <SaleRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='customer/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <CustomerRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='warehouses/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <WarehouseRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='report/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <ReportsRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='payments/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <PaymentsRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='product/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <ProductRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='shipping/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <ShippingRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='employee/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <EmployeeRoute />
            </RequireAuth>
          </Suspense>
        } />

        <Route path='advance/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <AdvanceRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='order/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <OrderRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='chat/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <ChatRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='profile/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <ProfileRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='cart/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <CartRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='accountant/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <AccountantRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route path='task/*' element={
          <Suspense fallback={<AppLoader />}>
            <RequireAuth>
              <TasksRoute />
            </RequireAuth>
          </Suspense>
        } />
        <Route
          path="camera/*"
          element={
            <Suspense fallback={<AppLoader />}>
              <RequireAuth>
                <CameraAIRoute />
              </RequireAuth>
            </Suspense>
          }
        />
        <Route path='notification/*'
          element={
            <Suspense fallback={<AppLoader />}>
              <RequireAuth>
                <NotificationRoute />
              </RequireAuth>
            </Suspense>
          }
        />

        <Route path="project_real_estate/*"
          element={
            <Suspense fallback={<AppLoader />}>
              <RequireAuth>
                <RealEstateRoute />
              </RequireAuth>
            </Suspense>
          } />

        <Route path="distribution/*"
          element={
            <Suspense fallback={<AppLoader />}>
              <RequireAuth>
                <DistributionRoute />
              </RequireAuth>
            </Suspense>
          } />


        <Route path="500" element={<Suspense fallback={<AppLoader />}><ErrorPage500 /></Suspense>} />
        <Route path="*" element={<Suspense fallback={<AppLoader />}><ErrorPage404 /></Suspense>} />
        <Route path="404" element={<Suspense fallback={<AppLoader />}><ErrorPage404 /></Suspense>} />
      </Route>
    </Routes>
  );
})


const RequireAuth = observer(({ children }: { children: JSX.Element }) => {
  let location = useLocation();
  const { sessionStore } = useCoreStores();
  if (!sessionStore.session) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
})

const SkipAuth = observer(({ children }: { children: JSX.Element }) => {
  let location = useLocation();
  const { sessionStore } = useCoreStores();
  if (sessionStore.session && !location.pathname.includes('privacy')) {
    return <Navigate to="/dashboard" state={{ from: location }} replace />;
  }
  return children;
})

