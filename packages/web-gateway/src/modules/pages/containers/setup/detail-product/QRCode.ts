// import { Request, Response } from "express";

export async function testQr(request: any, response: any): Promise<void> {
    const amount = request.body.amount ?? "";
    const bankId = request.body.bankId ?? "";
    const accNo = request.body.accNo ?? "";
    const des = request.body.memo ?? "";
  
    const planTextTemp = await createStringQRBanking(amount, bankId, accNo, des);
  
    response.send(planTextTemp);
  }
  
  export async function createStringQRBanking(amount: string, bankId: string, accNo: string, des: string): Promise<string> {
    // Phiên bản dữ liệu
    const payloadFormatIndicator = "000200";
  
    // Phương thức khởi tạo
    const pointOfInitiationMethod = "010211";
  
    // Consumer Account Information : Thông tin định danh người thụ hưởng
    const consumerAccountId = "38";
    const consumerAccountValueTemp = await consumerAccountValue(bankId, accNo);
  
    const consumerAccountLenght = consumerAccountValueTemp.length;
    const consumerAccount = consumerAccountId + consumerAccountLenght + consumerAccountValueTemp;
  
    //Transaction Currency: Mã tiền tệ
    const transactionCurrencyId = "53";
    const transactionCurrencyLenght = "03";
    const transactionCurrencyValue = "704";
    const transactionCurrency = transactionCurrencyId + transactionCurrencyLenght + transactionCurrencyValue;
  
    //Transaction Amount: Số tiền GD
    const transactionAmountId = "54";
  
    let transactionAmountValue = amount;
    let transactionAmountLenght;
    if (transactionAmountValue.length < 10) {
      transactionAmountLenght = "0" + transactionAmountValue.length;
    } else {
      transactionAmountLenght = transactionAmountValue.length;
    }
  
    const transactionAmount = transactionAmountId + transactionAmountLenght + transactionAmountValue;
  
    //Country Code: Mã quốc gia
    const countryCodeId = "58";
    const countryCodeLenght = "02";
    const countryCodeValue = "VN";
    const countryCode = countryCodeId + countryCodeLenght + countryCodeValue;
  
    // Additional Data Field Template: Thông tin bổ sung
    const infoId = "62";
    const infoValue = "08" + des?.length + des;
    const infoLenght = infoValue.length;
  
    const info = infoId + infoLenght + infoValue;
  
    // CRC (Cyclic Redundancy Check)
  
    const crcId = "63";
    const crcLenght = "04";
  
    const checksumTemp = payloadFormatIndicator + pointOfInitiationMethod + consumerAccount + transactionCurrency + transactionAmount + countryCode + info + crcId + crcLenght;
    const crcValue = await checksum(checksumTemp);
    const crc = crcId + crcLenght + crcValue;
  
    const string = payloadFormatIndicator + pointOfInitiationMethod + consumerAccount + transactionCurrency + transactionAmount + countryCode + info + crc;
    return string;
  }
  
  async function checksum(checksum: string): Promise<string> {
    return crc16(checksum);
  }
  
  function crc16(data: string): string {
    let crc = 0xFFFF;
    for (let i = 0; i < data.length; i++) {
      let x = ((crc >> 8) ^ data.charCodeAt(i)) & 0xFF;
      x ^= x >> 4;
      crc = ((crc << 8) ^ (x << 12) ^ (x << 5) ^ x) & 0xFFFF;
    }
    let trueCrc = crc.toString(16).toUpperCase();
    if (trueCrc.length < 4) {
      trueCrc = "0".repeat(4 - trueCrc.length) + trueCrc;
    }
    return trueCrc;
  }
  
  async function consumerAccountValue(bankId: string, accNo: string): Promise<string> {
    const guid = "0010A000000727";
  
    const serviceCodeId = "02";
    const serviceCodeLenght = "08";
    const type = rule(accNo);
    let serviceCodeValue: string;
    if (type == 2) {
      serviceCodeValue = "QRIBFTTC";
    } else {
      serviceCodeValue = "QRIBFTTA";
    }
    const serviceCode = serviceCodeId + serviceCodeLenght + serviceCodeValue;
  
    const lenghtId = "01";
  
    let lenghtValue: string;
    if (accNo.length >= 10) {
      lenghtValue = "0006" + bankId + "01" + accNo.length + accNo;
    } else {
      lenghtValue = "0006" + bankId + "010" + accNo.length + accNo;
    }
  
    const lenghtLt = lenghtValue.length;
  
    const lenght = lenghtId + lenghtLt + lenghtValue;
  
    const value = guid + lenght + serviceCode;
  
    return value;
  }
  
  export function rule(accNo: string): number {
    const length = accNo.length;
    // type: 1 stk - type: 2 so the
    let type = 0;
    if (length === 19 || length === 21) {
      type = 2;
    } else if ([8, 10, 11, 12, 13, 15].includes(length)) {
      type = 1;
    }
    return type;
  }