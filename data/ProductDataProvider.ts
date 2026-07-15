import { ExcelUtil } from '../utils/ExcelUtil';
import { ProductData } from '../types/ProductData';

export class ProductDataProvider {

    static getProductData(): ProductData[] {

        return ExcelUtil.getSheetData<ProductData>(
            './test-data/excel/TestData.xlsx',
            'Products'
        );

    }

}