    import { ExcelUtil } from '../utils/ExcelUtil';
import { CartData } from '../types/CartData';

export class CartDataProvider {

    static getCartData(): CartData[] {

        return ExcelUtil.getSheetData<CartData>(
            './test-data/excel/TestData.xlsx',
            'Cart'
        );

    }

}