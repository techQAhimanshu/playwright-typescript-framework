export class RandomDataUtil {

    static generateEmail(): string {

        const timestamp = Date.now();

        return `playwright${timestamp}@gmail.com`;

    }

}