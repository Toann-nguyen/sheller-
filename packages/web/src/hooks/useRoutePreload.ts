import { useCallback, useRef } from 'react';

const preloadedRoutes = new Set<string>();

const routeImports = {
    'accountant': () => import('../modules/accountant/routes'),
    'advance': () => import('../modules/advance/routes'),
    'camera': () => import('../modules/camera-ai/routes'),
    'cart': () => import('../modules/cart/routes'),
    'chat': () => import('../modules/chat/routers'),
    'customer': () => import('../modules/customer/routes'),
    'dashboard': () => import('../modules/dashboard/routes'),
    'distribution': () => import('../modules/distribution/routes'),
    'employee': () => import('../modules/employee/routes'),
    'home': () => import('../modules/home/home'),
    'marketing': () => import('../modules/marketing/routes'),
    'notification': () => import('../modules/notification/routes'),
    'order': () => import('../modules/order/routes'),
    'payments': () => import('../modules/payments/routes'),
    'product': () => import('../modules/product/routes'),
    'profile': () => import('../modules/profile/routes'),
    'project_real_estate': () => import('../modules/real-estate/routes'),
    'report': () => import('../modules/report/routes'),
    'sale': () => import('../modules/sale/routes'),
    'shipping': () => import('../modules/shipping/routes'),
    'task': () => import('../modules/task/routes'),
    'warehouse': () => import('../modules/warehouse/routes'),
};

export const useRoutePreload = () => {
    const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

    const preloadRoute = useCallback((route: string) => {
        if (preloadedRoutes.has(route)) {
            return;
        }

        if (hoverTimerRef.current) {
            clearTimeout(hoverTimerRef.current);
        }

        hoverTimerRef.current = setTimeout(() => {
            const importFn = routeImports[route as keyof typeof routeImports];
            if (importFn) {
                importFn().then(() => {
                    preloadedRoutes.add(route);
                }).catch((err) => {
                    console.warn(`Failed to preload route: ${route}`, err);
                });
            }
        }, 100);
    }, []);

    const cancelPreload = useCallback(() => {
        if (hoverTimerRef.current) {
            clearTimeout(hoverTimerRef.current);
            hoverTimerRef.current = null;
        }
    }, []);

    return {
        preloadRoute,
        cancelPreload,
    };
};
