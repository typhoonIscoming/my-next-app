// 背包最大容量6，物品重量分别为1, 2, 3，求最大价值
const capacity = 6;
const weights = [1, 2, 3, 4, 5];
const values = [6, 10, 12, 15, 24];

function knapsack(capacity, weights, values) {
	const n = weights.length;
	const dp = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));

	for (let i = 1; i <= n; i++) {
		for (let w = 1; w <= capacity; w++) {
			if (weights[i - 1] <= w) {
				dp[i][w] = Math.max(dp[i - 1][w], dp[i - 1][w - weights[i - 1]] + values[i - 1]);
			} else {
				dp[i][w] = dp[i - 1][w];
			}
		}
	}
	return dp[n][capacity];
}

console.log(knapsack(capacity, weights, values));
