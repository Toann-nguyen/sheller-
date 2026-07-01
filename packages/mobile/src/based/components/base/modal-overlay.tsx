import { observer } from "mobx-react";
import { View } from "native-base";
import React from "react";
import { uiService } from "../../../services/UIService";

export const ModalOverlayContainer = observer((props: any) => {
    if (uiService.modals.length === 0)
        return <View />
    return <View style={{ zIndex: 9999, position: 'absolute', width: '100%', height: '100%' }}>
        {uiService.modals.map((m) => m.content)}
    </View>
})