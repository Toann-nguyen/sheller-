import { useCoreStores } from "core-store";
import { useTranslation } from "react-i18next";
import { dataVariable } from "web-common";
import { MApingFactory } from "./maping-to-html";

const replaceMentionsUserInputValue = (htmlContent: string, key_name: string, htmlValue: string) => {
    let replacedContent = htmlContent
    let keyString = `<span class="dx-mention" spellcheck="false" data-marker="@" data-mention-value="${key_name}" data-id="${key_name}">﻿<span contenteditable="false"><span>@</span>${key_name}</span>﻿</span>`;
    keyString = keyString.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(keyString, 'g');
    replacedContent = replacedContent.replace(regex, htmlValue);
    return replacedContent;
};


export const mapingTemplateView = (htmlContent: string, data?: any) => {
    let replacedContent = htmlContent
    data.forEach(item => {
        let keyString = `<span class="dx-mention" spellcheck="false" data-marker="@" data-mention-value="${item.key_name}" data-id="${item.key_name}">﻿<span contenteditable="false"><span>@</span>${item.key_name}</span>﻿</span>`;
        keyString = keyString.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(keyString, 'g');
        replacedContent = replacedContent.replace(regex, item.sample_value);
    });
    return replacedContent;
}

export const MApingFactoryCreateContent = (htmlContent?: string, data?: any) => {
    const { t } = useTranslation("contracts")
    const { cacheStore: dataCacheStore } = useCoreStores()


    if (!htmlContent) return ""
    let modifiedContent = htmlContent
    let variableInHtml = dataVariable.filter(el =>
        modifiedContent.includes(el.key_name)
    )

    const generateVariableHandlers = () => {
        return {
            "ShippingAddress": MApingFactory.mapingShippingAddress(data),
            "RegisterDay": MApingFactory.mapingRegisterDay(data),
            "RegisterMonth": MApingFactory.mapingRegisterMonth(data),
            "RegisterYear": MApingFactory.mapingRegisterYear(data),
            "VATPayerTaxCode": MApingFactory.mapingVATPayerTaxCode(data),
            "InvoicesIssuanceDetail": MApingFactory.mapingInvoicesIssuanceDetail(data, t),
            "PaymentInstallmentDetail": MApingFactory.mapingPaymentInstallmentDetail(data, t),
            "ReceivingParty": MApingFactory.mapingReceivingParty(data),
            "CustomerBusinessAddress": MApingFactory.mapingCustomerBusinessAdress(data),
            "CustomerPhoneNumber": MApingFactory.mapingCustomerPhoneNumber(data),
            "CustomerBusinessName": MApingFactory.mapingCustomerBusinessName(data),
            "CustomerBusinessCode": MApingFactory.mapingCustomerBusinessCode(data),
            "CustomerBusinessAccount": MApingFactory.mapingCustomerBusinessAccount(data),
            "CustomerBusinessAccountBranch": MApingFactory.mapingCustomerBusinessAccountBranch(data),
            "CustomerRepresentativeName": MApingFactory.mapingCustomerRepresentativeName(data),
            "CustomerName": MApingFactory.mapingCustomerName(data),
            "CustomerPosition": MApingFactory.mapingCustomerPosition(data),
            "OfferingParty": MApingFactory.mapingOfferingParty(dataCacheStore.infoCompany),
            "ContractingPartyLogo": MApingFactory.mapingContractingPartyLogo(dataCacheStore.infoCompany),
            "ContractingPartyCompanyName": MApingFactory.mapingContractingPartyCompanyName(dataCacheStore.infoCompany),
            "ContractingPartyPhoneNumber": MApingFactory.mapingContractingPartyPhoneNumber(dataCacheStore.infoCompany),
            "ContractingPartyAddress": MApingFactory.mapingContractingPartyAddress(dataCacheStore.infoCompany),
            "ContractingPartyBusinessCode": MApingFactory.mapingContractingPartyBusinessCode(dataCacheStore.infoCompany),
            "ContractingPartyBusinessAccount": MApingFactory.mapingContractingPartyBusinessAccount(dataCacheStore.infoCompany),
            "ContractingPartyBusinessAccountBranch": MApingFactory.mapingContractingPartyBusinessAccountBranch(dataCacheStore.infoCompany),
            "ContractingPartyRepresentativeName": MApingFactory.mapingContractingPartyRepresentativeName(dataCacheStore.infoCompany),
            "ContractingPartyRepresentativePosition": MApingFactory.mapingContractingPartyRepresentativePosition(dataCacheStore.infoCompany),
            "ContractNumber": MApingFactory.mapingContractNumber(data),
            "ContractExpiryDate": MApingFactory.mapingContractExpiryDate(data),
            "ContractStartDate": MApingFactory.mapingContractStartDate(data),
            "ContractSigningDate": MApingFactory.mapingContractSigningDate(data),
            "ContractName": MApingFactory.mapingContractName(data),
            "ContractValue": MApingFactory.mapingContractValue(data),
            "CurrencyUnit": MApingFactory.mapingCurrencyUnit(data),
            "PaymentMethod": MApingFactory.mapingPaymentMethod(data, t),
            "ContractDepositConfirmation": MApingFactory.mapingContractDepositConfirmation(data, t),
            "PaymentInstallmentNumber": MApingFactory.mapingPaymentInstallmentNumber(data),
            "DepositAmount": MApingFactory.mapingDepositAmount(data),
            "DepositDeadline": MApingFactory.mapingDepositDeadline(data),
            "DepositRefundDeadline": MApingFactory.mapingDepositRefundDeadline(data),
            "VATInvoiceConfirmation": MApingFactory.mapingVATInvoiceConfirmation(data, t),
            "InvoiceIssuanceFrequency": MApingFactory.mapingInvoiceIssuanceFrequency(data),
            "VATPayerPhoneNumber": MApingFactory.mapingVATPayerPhoneNumber(data),
            "VATInvoiceAddress": MApingFactory.mapingVATInvoiceAddress(data),
            "PaymentRequestConfirmation": MApingFactory.mapingPaymentRequestConfirmation(data, t),
            "PaymentRequestDaysBeforeEachPaymentCycle": MApingFactory.mapingPaymentRequestDaysBeforeEachPaymentCycle(data),
            "PaymentProfileNames": MApingFactory.mapingPaymentProfileName(data),
            "SellerShippingConfirmation": MApingFactory.mapingSellerShippingConfirmation(data, t),
            "ShippingPartner": MApingFactory.mapingShippingPartner(data),
            "ShippingFee": MApingFactory.mapingShippingFee(data),
            "BuyerShippingFee": MApingFactory.mapingBuyerShippingFee(data),
            "SellerShippingFee": MApingFactory.mapingSellerShippingFee(data),
            "SellerPercentage": MApingFactory.mapingSellerPercentage(data),
            "BuyerPercentage": MApingFactory.mapingBuyerPercentage(data),
            "SeparateReceiptConfirmationForShippingFee": MApingFactory.mapingSeparateReceiptConfirmationForShippingFee(data, t),
            "ShippingFeePayee": MApingFactory.mapingShippingFeePayee(data, t),
            "DeliveryAddress": MApingFactory.mapingDeliveryAddress(data),
            "RecipientPhoneNumber": MApingFactory.mapingRecipientPhoneNumber(data),
            "DeliveryAddressType": MApingFactory.mapingDeliveryAddressType(data, t),
            "WarrantyPolicyConfirmation": MApingFactory.mapingWarrantyPolicyConfirmation(data, t),
            "WarrantyPeriodMonths": MApingFactory.mapingWarrantyPeriodMonths(data),
            "WarrantyPolicy": MApingFactory.mapingWarrantyPolicy(data),
            "MaintenancePolicyConfirmation": MApingFactory.mapingMaintenancePolicyConfirmation(data, t),
            "MaintenancePeriodMonths": MApingFactory.mapingMaintenancePeriodMonths(data),
            "MaintenancePolicy": MApingFactory.mapingMaintenancePolicy(data),
            "ProductSummaryTable": MApingFactory.mappingProductToHTMLTable(data, t)
        };
    };
    const variableHandlers = generateVariableHandlers();
    variableInHtml.forEach(variable => {
        const html = variableHandlers[variable.key_name];
        if (html) {
            modifiedContent = replaceMentionsUserInputValue(modifiedContent, variable.key_name, html);
        }
    });

    return modifiedContent;
}