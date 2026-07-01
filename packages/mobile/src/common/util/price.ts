
export function BuilderPrice(priceSetting, typeCustomer, counting_unit_id) {
    let price = 0;
    if (priceSetting && priceSetting.length > 0 && !counting_unit_id) {
        let item = priceSetting.find(x => x.customer_group_id === typeCustomer)
        if (item) {
            price = item.price;
        } else {
            price = priceSetting.find(x => x.customer_group_id === 0).price;
        }
    }
    if (priceSetting.length > 0 && counting_unit_id) {
        let item = priceSetting.find(x => x.customer_group_id === typeCustomer && x.counting_unit_id === counting_unit_id);
        if (item) {
            price = item.price;
        } else {
            price = priceSetting.find(x => x.customer_group_id === 0).price;
        }
    }
    return price;
}
