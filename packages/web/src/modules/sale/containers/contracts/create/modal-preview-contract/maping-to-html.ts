import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { CONTRACT_EXPORT_INVOICE_TIMES, CONTRACT_EXPORT_VAT_INVOICE_OPTION, CONTRACT_OBJECT_TYPE, CONTRACT_PAYMENT_METHOD, CONTRACT_PAYMENT_PERIOD_TYPE, CONTRACT_SHIPPING_FEE_PAY_TYPE, CONTRACT_SUBJECT_TYPE, LegalModel, TypeAddress } from "core-model";
import { baseUrl, CreateContractsModel, ProductInContractModel } from "core-server";
import moment from "moment";

const returnDotSpace = (dotLength: number) => {
    return ".".repeat(dotLength);
}

export class MApingFactory {

    static mappingProductToHTMLTable = (data: CreateContractsModel, t) => {
        const productTableHTML = `
        <table>
          <tbody>
            <tr data-table-row="1">
              <td class="ql-table-data-cell" data-table-row="1">
                <p class="ql-table-cell-line" data-table-row="1" data-table-cell="1" style="text-align: center;"><strong>${t("STT")}</strong></p>
              </td>
              <td class="ql-table-data-cell" data-table-row="1" >
                <p class="ql-table-cell-line" data-table-row="1" data-table-cell="2"><strong>${t("category")}</strong></p>
              </td>
              <td class="ql-table-data-cell" data-table-row="1">
                <p class="ql-table-cell-line" data-table-row="1" data-table-cell="3"><strong>${t("unit")}</strong></p>
              </td>
              <td class="ql-table-data-cell" data-table-row="1">
                <p class="ql-table-cell-line" data-table-row="1" data-table-cell="4"><strong>${t("quantity")}</strong></p>
              </td>
              <td class="ql-table-data-cell" data-table-row="1">
                <p class="ql-table-cell-line" data-table-row="1" data-table-cell="5"><strong>${t("price")}</strong></p>
              </td>
              <td class="ql-table-data-cell" data-table-row="1">
                <p class="ql-table-cell-line" data-table-row="1" data-table-cell="6"><strong>${t("total")}</strong></p>
              </td>
            </tr>
            ${MApingFactory.productsToHTMLRows(data?.product_list || [])}
            <tr data-table-row="997">
            <td class="ql-table-data-cell" data-table-row="997">
              <p class="ql-table-cell-line" data-table-row="997" data-table-cell="1">${t("total_value")}</p>
            </td>
            <td class="ql-table-data-cell" data-table-row="997" >
            <p class="ql-table-cell-line" data-table-row="997" data-table-cell="2"><br></p>
          </td>
          <td class="ql-table-data-cell" data-table-row="997">
            <p class="ql-table-cell-line" data-table-row="997" data-table-cell="3"><br></p>
          </td>
          <td class="ql-table-data-cell" data-table-row="997">
            <p class="ql-table-cell-line" data-table-row="997" data-table-cell="4"><br></p>
          </td>
          <td class="ql-table-data-cell" data-table-row="997">
            <p class="ql-table-cell-line" data-table-row="997" data-table-cell="5"><br></p>
          </td>
            <td class="ql-table-data-cell" data-table-row="997">
              <p class="ql-table-cell-line" data-table-row="997" data-table-cell="6">${currencyFormat(Math.round(data?.totalProductAmount || 0))}</p>
            </td>
          </tr>
          <tr data-table-row="998">
            <td class="ql-table-data-cell" data-table-row="998">
              <p class="ql-table-cell-line" data-table-row="998" data-table-cell="1">${t("total_tax")}</p>
            </td>
            <td class="ql-table-data-cell" data-table-row="998" >
            <p class="ql-table-cell-line" data-table-row="998" data-table-cell="2"><br></p>
          </td>
          <td class="ql-table-data-cell" data-table-row="998">
            <p class="ql-table-cell-line" data-table-row="998" data-table-cell="3"><br></p>
          </td>
          <td class="ql-table-data-cell" data-table-row="998">
            <p class="ql-table-cell-line" data-table-row="998" data-table-cell="4"><br></p>
          </td>
          <td class="ql-table-data-cell" data-table-row="998">
            <p class="ql-table-cell-line" data-table-row="998" data-table-cell="5"><br></p>
          </td>
            <td class="ql-table-data-cell" data-table-row="998">
              <p class="ql-table-cell-line" data-table-row="998" data-table-cell="6">${currencyFormat(Math.round(data?.totalProductTax || 0))}</p>
            </td>
          </tr>
          <tr data-table-row="999">
            <td class="ql-table-data-cell" data-table-row="999">
              <p class="ql-table-cell-line" data-table-row="999" data-table-cell="1"><strong>${t("total_payment")}</strong></p>
            </td>
            <td class="ql-table-data-cell" data-table-row="999" >
              <p class="ql-table-cell-line" data-table-row="999" data-table-cell="2"><br></p>
            </td>
            <td class="ql-table-data-cell" data-table-row="999">
              <p class="ql-table-cell-line" data-table-row="999" data-table-cell="3"><br></p>
            </td>
            <td class="ql-table-data-cell" data-table-row="999">
              <p class="ql-table-cell-line" data-table-row="999" data-table-cell="4"><br></p>
            </td>
            <td class="ql-table-data-cell" data-table-row="999">
              <p class="ql-table-cell-line" data-table-row="999" data-table-cell="5"><br></p>
            </td>
            <td class="ql-table-data-cell" data-table-row="999">
              <p class="ql-table-cell-line" data-table-row="999" data-table-cell="6"><strong>${currencyFormat(Math.round(data?.totalProductPayment || 0))}</strong></p>
            </td>
          </tr>
          </tbody>
        </table>
      `

        return productTableHTML
    }

    static mappingLegalEntityToHTML = () => {

    }
    static mapingShippingAddress = (data: CreateContractsModel) => {
        return data.shipping_address ? data.shipping_address.address + ", " + data.shipping_address.ward + ", " + data.shipping_address.district + ", " + data.shipping_address.province : returnDotSpace(100)
    }

    static mapingRegisterDay = (data: CreateContractsModel) => {
        return moment(data.sign_date).get('date')
    }
    static mapingRegisterMonth = (data: CreateContractsModel) => {
        return moment(data.sign_date).get('month')
    }
    static mapingRegisterYear = (data: CreateContractsModel) => {
        return moment(data.sign_date).get('year')
    }
    static productToHTMLRow = (product: ProductInContractModel, parentIndex: number): string => {
        const returnStt = (index) => {
            if (index === 0) return parentIndex + 1
            return (parentIndex + 1) + "." + (index)
        }

        return product.expected_quantity.map((quantity, index) =>
            `
        <tr data-table-row="${parentIndex + 2}" >
            <td class="ql-table-data-cell" data-table-row="${parentIndex + 2}" data-table-cell="1" style="text-align: center;">${(returnStt(index))}</td>
            <td class="ql-table-data-cell" data-table-row="${parentIndex + 2}" data-table-cell="2" >
                <p class="ql-table-cell-line" data-table-row="${parentIndex + 2}" data-table-cell="2">${product.name}</p>
                <p class="ql-table-cell-line" data-table-row="${parentIndex + 2}" data-table-cell="2">
                     <span style="font-size: 10pt;">sku: ${product.sku}</span> 
                </p>
            </td>
            <td class="ql-table-data-cell" data-table-row="${parentIndex + 2}" data-table-cell="3">${quantity.unit?.name}</td>
            <td class="ql-table-data-cell" data-table-row="${parentIndex + 2}" data-table-cell="4">${quantity.quantity}</td>
            <td class="ql-table-data-cell" data-table-row="${parentIndex + 2}" data-table-cell="5">${currencyFormat(quantity.price)}</td>
            <td class="ql-table-data-cell" data-table-row="${parentIndex + 2}" data-table-cell="6">${currencyFormat(quantity.totalAmount)}</td>
        </tr>
    `
        ).join('')
    };
    static productsToHTMLRows = (products: ProductInContractModel[]): string => {
        return products.map((product, index) => this.productToHTMLRow(product, index)).join('');
    };
    static mapingCustomerBusinessAdress = (data: CreateContractsModel) => {
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data?.contact?.address ? data?.contact?.address : returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.address + ", " + data?.default_enterprise?.ward + ", " + data?.default_enterprise?.district + ", " + data?.default_enterprise?.province
            }
        }
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data?.customer?.address ? data?.customer?.address : returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.address + ", " + data?.default_enterprise?.ward + ", " + data?.default_enterprise?.district + ", " + data?.default_enterprise?.province
            }
        }
        return returnDotSpace(100)
    }
    static mapingCustomerPhoneNumber = (data: CreateContractsModel) => {
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data?.contact?.phone_number ? data?.contact?.phone_number : returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.phone_number ? data?.default_enterprise?.phone_number : returnDotSpace(100)
            }
        }
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data?.customer?.phone_number ? data?.customer?.phone_number : returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.phone_number ? data?.default_enterprise?.phone_number : returnDotSpace(100)
            }
        }
        return returnDotSpace(100)
    }
    static mapingCustomerBusinessName = (data: CreateContractsModel) => {
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                let fullName = data?.contact?.fullname
                return fullName
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.name ? data?.default_enterprise?.name : returnDotSpace(100)
            }
        }
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                let fullName = data?.contact?.fullname
                return fullName
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.name ? data?.default_enterprise?.name : returnDotSpace(100)
            }
        }
        return returnDotSpace(100)
    }
    static mapingCustomerBusinessCode = (data: CreateContractsModel) => {
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.tax_code ? data?.default_enterprise?.tax_code : returnDotSpace(100)
            }
        }
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.tax_code ? data?.default_enterprise?.tax_code : returnDotSpace(100)
            }
        }
        return returnDotSpace(100)
    }
    static mapingCustomerBusinessAccount = (data: CreateContractsModel) => {
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data?.default_bankAccount?.account_number ? data?.default_bankAccount?.account_number : returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.enterPriseDefaultBankAccount?.account_number ? data?.enterPriseDefaultBankAccount?.account_number : returnDotSpace(100)
            }
        }
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data?.default_bankAccount?.account_number ? data?.default_bankAccount?.account_number : returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.enterPriseDefaultBankAccount?.account_number ? data?.enterPriseDefaultBankAccount?.account_number : returnDotSpace(100)
            }
        }
        return returnDotSpace(100)
    }
    static mapingVATPayerTaxCode = (data: CreateContractsModel) => {
        return data.export_vat_adress?.tax_code ? data.export_vat_adress?.tax_code : returnDotSpace(50)
    }
    static mapingPaymentInstallmentDetail = (data: CreateContractsModel, t) => {
        let html = ""
        if (data.option_payment == CONTRACT_PAYMENT_PERIOD_TYPE.MULTIPLE) {
            html = data.option_deposit?.data_deposit?.map((item, index) => {
                return `${t("period") + (index + 1)}: ${moment(item.day).format('DD/MM/YYYY')}, ${t("value")}: ${currencyFormat(item.price)} ${CURRENCY_MONEY.VND} <br>`
            }).join("") || ""
        }
        if (data.option_payment == CONTRACT_PAYMENT_PERIOD_TYPE.ONE) {
            html = `${t("period") + "1"}: ${moment(data.once_period_pay_date).format('DD/MM/YYYY')} <br>`
        }

        return `<span>${html}</span>`

    }
    static mapingInvoicesIssuanceDetail = (data: CreateContractsModel, t) => {
        let html = returnDotSpace(1000)
        if (data.vat_export_times_type == CONTRACT_EXPORT_INVOICE_TIMES.ONE) {
            html = `${t("time_count") + "1"}: ${moment(data.once_period_export_date).format('DD/MM/YYYY')} <br>`
        }
        if (data.vat_export_times_type == CONTRACT_EXPORT_INVOICE_TIMES.MULTIPLE && data.vat_mutiple_export_options == CONTRACT_EXPORT_VAT_INVOICE_OPTION.AT_SPECIAL_DATE) {
            html = data.vat_export_times?.map((item, index) => {
                return `${t("time_count") + (index + 1)}: ${moment(item.date).format('DD/MM/YYYY')}, ${t("value")}: ${currencyFormat(item.vat_total)} ${CURRENCY_MONEY.VND} <br>`
            }).join("")
        }

        return `<span>${html}</span>`
    }
    static mapingReceivingParty = (data: CreateContractsModel) => {
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                let fullName = data?.contact?.fullname
                return fullName
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.name ? data?.default_enterprise?.name : returnDotSpace(100)
            }
        }
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                let fullName = data?.contact?.fullname
                return fullName
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.name ? data?.default_enterprise?.name : returnDotSpace(100)
            }
        }
        return returnDotSpace(100)
    }
    static mapingCustomerBusinessAccountBranch = (data: CreateContractsModel) => {
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data?.default_bankAccount?.bank_name ? data?.default_bankAccount?.bank_name : returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.enterPriseDefaultBankAccount?.bank_name ? data?.enterPriseDefaultBankAccount?.bank_name : returnDotSpace(100)
            }
        }
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data?.default_bankAccount?.bank_name ? data?.default_bankAccount?.bank_name : returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.enterPriseDefaultBankAccount?.bank_name ? data?.enterPriseDefaultBankAccount?.bank_name : returnDotSpace(100)
            }
        }
        return returnDotSpace(100)
    }
    static mapingCustomerRepresentativeName = (data: CreateContractsModel) => {
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data.contact?.fullname
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.representative ? data?.default_enterprise?.representative : returnDotSpace(100)
            }
        }
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data.customer?.fullname
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.representative ? data?.default_enterprise?.representative : returnDotSpace(100)
            }
        }
        return returnDotSpace(100)
    }
    static mapingCustomerName = (data: CreateContractsModel) => {
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                let fullName = data?.contact?.lastname + " " + data?.contact?.middlename + " " + data?.contact?.lastname
                return fullName
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.name ? data?.default_enterprise?.name : returnDotSpace(100)
            }
        }
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                let fullName = data?.contact?.lastname + " " + data?.contact?.middlename + " " + data?.contact?.lastname
                return fullName
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.name ? data?.default_enterprise?.name : returnDotSpace(100)
            }
        }
        return returnDotSpace(100)
    }
    static mapingCustomerPosition = (data: CreateContractsModel) => {
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data?.contact?.position ? data?.contact?.position : returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.position ? data?.default_enterprise?.position : returnDotSpace(100)
            }
        }
        if (data?.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                return data?.contact?.position ? data?.contact?.position : returnDotSpace(100)
            }
            if (data?.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                return data?.default_enterprise?.position ? data?.default_enterprise?.position : returnDotSpace(100)
            }
        }
        return returnDotSpace(100)
    }
    static mapingOfferingParty = (inforCompany: LegalModel) => {
        return inforCompany.name ? inforCompany.name : returnDotSpace(100)
    }
    static mapingContractingPartyLogo = (inforCompany: LegalModel) => {
        let url = baseUrl + "/api/v1/resources/view/" + inforCompany?.image_ids //+ `&v=${Date.now()}`
        let logo = `<img height="20" width="100" src=${url} />`
        return logo
    }
    static mapingContractingPartyCompanyName = (inforCompany: LegalModel) => {
        return inforCompany.name ? inforCompany.name : returnDotSpace(100)
    }
    static mapingContractingPartyPhoneNumber = (inforCompany: LegalModel) => {
        return inforCompany.phone_number ? inforCompany.phone_number : returnDotSpace(100)
    }
    static mapingContractingPartyAddress = (inforCompany: LegalModel) => {
        let address = inforCompany.address + ", " + inforCompany.ward + ", " + inforCompany.district + ", " + inforCompany.province
        return address ? address : returnDotSpace(100)
    }
    static mapingContractingPartyBusinessCode = (inforCompany: LegalModel) => {
        return inforCompany.tax_code ? inforCompany.tax_code : returnDotSpace(100)
    }
    static mapingContractingPartyBusinessAccount = (inforCompany: LegalModel) => {
        return returnDotSpace(100)
    }
    static mapingContractingPartyBusinessAccountBranch = (inforCompany: LegalModel) => {
        return returnDotSpace(100)
    }
    static mapingContractingPartyRepresentativeName = (inforCompany: LegalModel) => {
        return inforCompany.representative ? inforCompany.representative : returnDotSpace(100)
    }
    static mapingContractingPartyRepresentativePosition = (inforCompany: LegalModel) => {
        return inforCompany?.position ? inforCompany?.position : returnDotSpace(100)
    }
    static mapingContractNumber = (data: CreateContractsModel) => {
        return data.contract_number ? data.contract_number : returnDotSpace(100)
    }
    static mapingContractExpiryDate = (data: CreateContractsModel) => {
        return data.effect_date_to ? moment(data.effect_date_to).format("DD/MM/YYYY") : returnDotSpace(50)
    }
    static mapingContractStartDate = (data: CreateContractsModel) => {
        return data.effect_date_from ? moment(data.effect_date_from).format("DD/MM/YYYY") : returnDotSpace(50)
    }
    static mapingContractSigningDate = (data: CreateContractsModel) => {
        return data.sign_date ? moment(data.sign_date).format("DD/MM/YYYY") : returnDotSpace(50)
    }
    static mapingContractName = (data: CreateContractsModel) => {
        return data.contract_template?.name ? data.contract_template?.name : returnDotSpace(100)
    }
    static mapingContractValue = (data: CreateContractsModel) => {
        return data.contract_value ? currencyFormat(data.contract_value) : returnDotSpace(100)
    }
    static mapingCurrencyUnit = (data: CreateContractsModel) => {
        return CURRENCY_MONEY.VND
    }
    static mapingPaymentMethod = (data: CreateContractsModel, t) => {
        if (data.payment_method == CONTRACT_PAYMENT_METHOD.CASH) {
            return t("money")
        }

        if (data.payment_method == CONTRACT_PAYMENT_METHOD.INTERNET_BAKING) {
            return t("bank")
        }

        if (data.payment_method == CONTRACT_PAYMENT_METHOD.OTHER) {
            return t("other")
        }
        return returnDotSpace(40)
    }
    static mapingContractDepositConfirmation = (data: CreateContractsModel, t) => {
        return Boolean(data.is_deposit) ? t("yes") : t("no")
    }
    static mapingPaymentInstallmentNumber = (data: CreateContractsModel) => {

        if (data.option_payment == CONTRACT_PAYMENT_PERIOD_TYPE.MULTIPLE) {
            return data.payment_period_lists ? data.payment_period_lists.length : returnDotSpace(50)
        }
        if (data.option_payment == CONTRACT_PAYMENT_PERIOD_TYPE.ONE) {
            return 1
        }
        return returnDotSpace(50)
    }
    static mapingDepositAmount = (data: CreateContractsModel) => {
        return data.option_deposit?.deposit_money ? currencyFormat(data.option_deposit.deposit_money) : "0"
    }
    static mapingDepositDeadline = (data: CreateContractsModel) => {
        return data.deposit_options.date ? moment(data.deposit_options.date).format("DD/MM/YYYY") : returnDotSpace(50)
    }
    static mapingDepositRefundDeadline = (data: CreateContractsModel) => {
        return data.refund_deposit_options.date ? moment(data.refund_deposit_options.date).format("DD/MM/YYYY") : returnDotSpace(50)
    }
    static mapingVATInvoiceConfirmation = (data: CreateContractsModel, t) => {
        return Boolean(data.is_export_vat_invoince) ? t("yes") : t("no")
    }
    static mapingInvoiceIssuanceFrequency = (data: CreateContractsModel) => {
        return data.vat_export_times_type == CONTRACT_EXPORT_INVOICE_TIMES.ONE ? "1" : data.vat_export_times.length
    }
    static mapingVATPayerPhoneNumber = (data: CreateContractsModel) => {
        return data.export_vat_adress?.phone_number ? data.export_vat_adress?.phone_number : returnDotSpace(50)
    }
    static mapingVATInvoiceAddress = (data: CreateContractsModel) => {
        return data.export_vat_adress?.address ? `${data.export_vat_adress?.address}, ${data.export_vat_adress?.ward}, ${data.export_vat_adress?.district}, ${data.export_vat_adress?.province}` : returnDotSpace(300)
    }
    static mapingPaymentRequestConfirmation = (data: CreateContractsModel, t) => {
        return Boolean(data.is_propose_payment) ? t("yes") : t("no")
    }
    static mapingPaymentRequestDaysBeforeEachPaymentCycle = (data: CreateContractsModel) => {
        return data.propose_payment_before ? data.propose_payment_before : returnDotSpace(50)
    }
    static mapingPaymentProfileName = (data: CreateContractsModel) => {
        let html = data.required_document_set ? data.required_document_set?.map((item, index) => {
            return `${item.document_name || returnDotSpace(100)} <br>`
        }).join("") : undefined
        if (html) {
            return `<p<span>${html}</span></p>`
        } else {
            return returnDotSpace(100)
        }
    }
    static mapingSellerShippingConfirmation = (data: CreateContractsModel, t) => {
        return Boolean(data.is_seller_transfer) ? t("yes") : t("no")
    }
    static mapingShippingPartner = (data: CreateContractsModel) => {
        return data.shipping_partner_code ? data.shipping_partner_code : returnDotSpace(50)
    }
    static mapingShippingFee = (data: CreateContractsModel) => {
        return data.shipping_fee ? currencyFormat(data.shipping_fee) : returnDotSpace(50)
    }
    static mapingBuyerShippingFee = (data: CreateContractsModel) => {
        return data.fee_percent_buyer_incur ? currencyFormat((Number(data.fee_percent_buyer_incur) || 0) * (Number(data.shipping_fee) || 0)) : returnDotSpace(50)
    }
    static mapingSellerShippingFee = (data: CreateContractsModel) => {
        return data.fee_percent_seller_incur ? currencyFormat((Number(data.fee_percent_seller_incur) || 0) * (Number(data.shipping_fee) || 0)) : returnDotSpace(50)
    }
    static mapingSellerPercentage = (data: CreateContractsModel) => {
        return data.fee_percent_seller_incur ? data.fee_percent_seller_incur : returnDotSpace(50)
    }
    static mapingBuyerPercentage = (data: CreateContractsModel) => {
        return data.fee_percent_buyer_incur ? data.fee_percent_buyer_incur : returnDotSpace(50)
    }
    static mapingSeparateReceiptConfirmationForShippingFee = (data: CreateContractsModel, t) => {
        return data.seperate_shipping_fee_invoice ? t("yes") : t("no")
    }
    static mapingShippingFeePayee = (data: CreateContractsModel, t) => {
        if (data?.fee_payer_type === CONTRACT_SHIPPING_FEE_PAY_TYPE.SELLER) {
            return t("buyer_pay")
        }
        if (data?.fee_payer_type === CONTRACT_SHIPPING_FEE_PAY_TYPE.BUYER) {
            return t("seler_pay")
        }
        if (data?.fee_payer_type === CONTRACT_SHIPPING_FEE_PAY_TYPE.BOTH) {
            return t("both_pay")
        }
        return returnDotSpace(50)
    }
    static mapingDeliveryAddress = (data: CreateContractsModel) => {
        return data.shipping_address ? `${data.shipping_address?.address}, ${data.shipping_address?.ward}, ${data.shipping_address?.district}, ${data.shipping_address?.province}` : returnDotSpace(200)
    }
    static mapingRecipientPhoneNumber = (data: CreateContractsModel) => {
        return data.shipping_address?.phone_number ? data.shipping_address?.phone_number : returnDotSpace(50)
    }
    static mapingDeliveryAddressType = (data: CreateContractsModel, t) => {
        return data.shipping_address?.type == TypeAddress.HOME ? t("home") : t("office")
    }
    static mapingWarrantyPolicyConfirmation = (data: CreateContractsModel, t) => {
        return Boolean(data.is_guarantee) ? t("yes") : t("no")
    }
    static mapingWarrantyPeriodMonths = (data: CreateContractsModel) => {
        return data.month_gaurantee ? data.month_gaurantee : returnDotSpace(50)
    }
    static mapingWarrantyPolicy = (data: CreateContractsModel) => {
        return data.gaurantee_policy ? data.gaurantee_policy : returnDotSpace(50)
    }
    static mapingMaintenancePolicyConfirmation = (data: CreateContractsModel, t) => {
        return Boolean(data.is_maintainace) ? t("yes") : t("no")
    }
    static mapingMaintenancePeriodMonths = (data: CreateContractsModel) => {
        return data.month_maintaince ? data.month_maintaince : returnDotSpace(50)
    }
    static mapingMaintenancePolicy = (data: CreateContractsModel) => {
        return data.maintaince_policy ? data.maintaince_policy : returnDotSpace(50)
    }


}

