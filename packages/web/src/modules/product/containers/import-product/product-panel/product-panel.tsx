
import { useCallback, useEffect, useState } from 'react';

import { ImportProductModel } from 'core-server';
import LoadPanel from 'devextreme-react/load-panel';
import { observer } from 'mobx-react';
import React from 'react';
import { ProductPanelDetails } from './product-panel-detail';
import "./product-panel.css";

type WithLoadProps = {
    loading?: boolean;
    hasData: boolean;
    panelProps: { container: string; position: { of: string } };
}

export const withLoadPanel = <T extends object>(WrappedComponent: React.ComponentType<T>) => {
    return ({ panelProps, loading = false, hasData, ...props }: WithLoadProps & Partial<T>): React.ReactElement => {
        if (!hasData) {
            return <LoadPanel showPane={false} visible {...panelProps} />;
        } else {
            return (
                <>
                    {loading && <LoadPanel showPane={false} visible {...panelProps} />}
                    <WrappedComponent {...(props as T)} />
                </>
            );
        }
    };
};

const ContactPanelWithLoadPanel = withLoadPanel(ProductPanelDetails);

export const ProductPanel = observer(({ product, isOpened, changePanelOpened, changePanelPinned }: { product?: ImportProductModel, isOpened: boolean, changePanelOpened: (value: boolean) => void, changePanelPinned: () => void }) => {

    const [data, setData] = useState<ImportProductModel | undefined>();

    const onDataChanged = useCallback(data => {
        setData(data);
    }, []);

    useEffect(() => {
        setData(product);
    }, [product])

    return (
        <ContactPanelWithLoadPanel
            product={product}
            hasData={!!product}
            isOpened={isOpened}
            onDataChanged={onDataChanged}
            changePanelOpened={changePanelOpened}
            changePanelPinned={changePanelPinned}
            panelProps={{
                position: { of: '.panel' },
                container: '.panel'
            }}
        />
    );
})
