import { ExcelUtil } from '../utils/ExcelUtil';
import { CheckoutData } from '../types/CheckoutData';

export class CheckoutDataProvider {

    static getCheckoutData(): CheckoutData[] {

        return ExcelUtil.getSheetData<CheckoutData>(
            './test-data/excel/TestData.xlsx',
            'Checkout'
        );

    }

}