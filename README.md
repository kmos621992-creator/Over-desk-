# Swap fee calculator

A dependency-free JavaScript utility for calculating swap fees in integer token
units. It calculates the fee from the input amount, then returns the remaining
amount available to swap.

```js
import { calculateSwapFee } from "./src/swap-fee.js";

const quote = calculateSwapFee(100_000n, 30); // 30 bps = 0.3%
// { amountIn: 100000n, feeAmount: 300n, amountAfterFee: 99700n }
```

`amountIn` must be a non-negative `bigint` in the token's smallest unit.
`feeBps` must be an integer from 0 to 10,000 (100%); 100 bps equals 1%.
Fractional fee units are rounded down. The utility only calculates the fee; it
does not execute swaps, handle token decimals, or transfer collected fees.

Run the tests with `npm test`.
