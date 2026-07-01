import { Colors, Fonts } from "app-assets";
import { useStores } from "app-store";
import { observer } from "mobx-react";
import { Spinner, View } from "native-base";
import React from "react";
import { Text } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export const ModalLoading = observer((props: any) => {
    // const { isLoading } = React.useContext(LoadingContext) as LoadingContextType;
    const { uiStore } = useStores();
    if (uiStore.isLoading2)
        return <View style={{ flex: 1, width: "100%", height: '100%', justifyContent: 'center', alignItems: 'center', zIndex: 999999, position: 'absolute', backgroundColor: 'rgba(0,0,0,0.1)' }}>
            {uiStore.customMessage ?
                uiStore.customMessage()
                :
                <View style={{ backgroundColor: 'rgba(0,0,0,0.8)', padding: 20, borderRadius: 16, justifyContent: 'center', alignItems: 'center', }}>
                    <Icon name="checkmark-circle-sharp" size={30} color="#fff" />
                    <Text style={{ fontFamily: Fonts.family.SFProDisplay, color: '#fff' }}>{uiStore.message}</Text>
                </View>
            }
        </View>
    if (uiStore.isLoading)
        return <View style={{ flex: 1, width: "100%", height: '100%', justifyContent: 'center', alignItems: 'center', zIndex: 9999, position: 'absolute', backgroundColor: 'rgba(0,0,0,0.1)' }}>
            <Spinner color={Colors.primary[1]} size="lg" />
        </View>
    else {
        return <View />
    }
})