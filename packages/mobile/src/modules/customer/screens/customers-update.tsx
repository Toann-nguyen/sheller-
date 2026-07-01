import { Colors } from "app-assets";
import { ButtonBase, Default } from "app-component";
import { useStores } from "app-store";
import { CustomerModel } from "core-model";
import { CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { Stack, Toast } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, ScrollView, View } from "react-native";
import { CreateCustomersCompany } from "../../../containers/customer/create-customers-company";
import { CreateCustomersPersonal } from "../../../containers/customer/create-customers-personal";
import styles from "./styles/customer";

interface IProps {
    navigation: any;
    route: any;
}
export const CustomersUpdateScreen = observer(({ navigation, route }: IProps) => {
    const data = route.params.data;
    const [customer, setCustomer] = React.useState<CustomerModel>(new CustomerModel())
    const { uiStore } = useStores()
    React.useEffect(() => {
        let temp = data;
        if (data) {
            if (data.type === 1) {
                temp.type = true;
            }
            if (data.company) {
                temp.company_name = data.company.company_name;
                temp.company_address = data.company.company_address;
                temp.business_code = data.company.business_code;
                temp.company_phone_number = data.company.company_phone_number;
                temp.company_email = data.company.company_email;
                temp.accountant_name = data.company.accountant_name;
                temp.company_name = data.company.company_name;
                temp.accountant_phone_number = data.company.accountant_phone_number;
                temp.accountant_email = data.company.accountant_email;
                temp.headquarter_address = data.company.headquarter_address;
            }
            setCustomer(temp);
        }
    }, [data])

    const onCreate = async () => {
        if (!customer.type) {
            if (!customer.name) {
                Toast.show({ title: "Vui lòng nhập tên khách hàng", placement: "top", backgroundColor: Colors.semantic[1], duration: 1000 })
                return;
            }
        }
        if (customer.type) {
            if (!customer.company_name) {
                Toast.show({ title: "Vui lòng nhập tên công ty", placement: "top", backgroundColor: Colors.semantic[1], duration: 1000 })
                return;
            }
            if (!customer.name) {
                Toast.show({ title: "Vui lòng nhập đầu mối", placement: "top", backgroundColor: Colors.semantic[1], duration: 1000 })
                return;
            }
        }
        uiStore.showLoading();
        const res = await CustomerAPI.updateCustomer(customer.id, customer);
        uiStore.hideLoading();
        if (res.Status) {
            DeviceEventEmitter.emit('refreshCustomers')
            Toast.show({ title: "Thêm khách hàng mới thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 1000 })
            navigation.goBack()

        } else {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: Colors.semantic[1], duration: 1000 })
        }
    }
    return (
        <View style={styles.container}>
            <Default title="Cập nhật khách hàng" leftButton />
            <ScrollView contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
            >
                <Stack space={3}>
                    {!customer.type ?
                        <CreateCustomersPersonal customer={customer} />
                        :
                        <CreateCustomersCompany customer={customer} />
                    }
                </Stack>
            </ScrollView>
            <Stack position={"absolute"} left={0} right={0} bottom={0} backgroundColor="#fff" paddingBottom={6} px={3}>
                <ButtonBase template="PRIMARY" onPress={onCreate} label="Cập nhật" />
            </Stack>
        </View>
    );
})