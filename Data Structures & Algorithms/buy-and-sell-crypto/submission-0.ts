class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let minPrice = prices[0]
        let maxProfits = 0
        for(let i = 0; i <prices.length; i++){
            if (prices[i] < minPrice){
                minPrice = prices[i]
            }
            else if(prices[i] - minPrice > maxProfits){
                maxProfits = prices[i] - minPrice
            }
        }
                    return maxProfits

    }
}
