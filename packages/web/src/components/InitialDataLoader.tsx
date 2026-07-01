import { useEffect, useState } from 'react';
import { useCoreStores } from 'core-store';
import { AppLoader } from '../based/components/custom/app-loader';

interface InitialDataLoaderProps {
    children: React.ReactNode;
}

interface LoaderState {
    isLoading: boolean;
    error: string | null;
}

export const InitialDataLoader: React.FC<InitialDataLoaderProps> = ({ children }) => {
    const { sessionStore } = useCoreStores();
    const [state, setState] = useState<LoaderState>({
        isLoading: true,
        error: null,
    });

    useEffect(() => {
        let isMounted = true;

        const loadInitialData = async () => {
            if (!sessionStore.session?.token) {
                if (isMounted) {
                    setState({ isLoading: false, error: null });
                }
                return;
            }

            try {
                const loadPromises: Promise<any>[] = [];

                if (sessionStore.profile && sessionStore.role_info && sessionStore.warehouse_working) {
                    if (isMounted) {
                        setState({ isLoading: false, error: null });
                    }
                    return;
                }

                await Promise.all(loadPromises);

                if (isMounted) {
                    setState({ isLoading: false, error: null });
                }
            } catch (error) {
                if (isMounted) {
                    setState({
                        isLoading: false,
                        error: error instanceof Error ? error.message : 'Failed to load initial data',
                    });
                }
            }
        };

        loadInitialData();

        return () => {
            isMounted = false;
        };
    }, [sessionStore.session?.token, sessionStore.profile, sessionStore.role_info, sessionStore.warehouse_working]);

    if (state.isLoading) {
        return <AppLoader />;
    }

    return <>{children}</>;
};
