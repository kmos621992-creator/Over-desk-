import assert from "node:assert/strict";
import test from "node:test";
import { calculateSwapFee } from "../src/swap-fee.js";

test("calculates a 0.3% fee in integer units", () => {
  assert.deepEqual(calculateSwapFee(100_000n, 30), {
    amountIn: 100_000n,
    feeAmount: 300n,
    amountAfterFee: 99_700n,
  });
});

test("rounds fractional fee units down", () => {
  assert.deepEqual(calculateSwapFee(1n, 30), {
    amountIn: 1n,
    feeAmount: 0n,
    amountAfterFee: 1n,
  });
});

test("supports zero and maximum fee rates", () => {
  assert.equal(calculateSwapFee(42n, 0).feeAmount, 0n);
  assert.deepEqual(calculateSwapFee(42n, 10_000), {
    amountIn: 42n,
    feeAmount: 42n,
    amountAfterFee: 0n,
  });
});

test("rejects invalid amounts and fee rates", () => {
  assert.throws(() => calculateSwapFee(-1n, 30), TypeError);
  assert.throws(() => calculateSwapFee(1, 30), TypeError);
  assert.throws(() => calculateSwapFee(1n, -1), RangeError);
  assert.throws(() => calculateSwapFee(1n, 10_001), RangeError);
  assert.throws(() => calculateSwapFee(1n, 1.5), RangeError);
});
