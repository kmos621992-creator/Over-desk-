const BASIS_POINTS_DENOMINATOR = 10_000n;
const MAX_FEE_BPS = 10_000;

export function calculateSwapFee(amountIn, feeBps) {
  if (typeof amountIn !== "bigint" || amountIn < 0n) {
    throw new TypeError("amountIn must be a non-negative bigint");
  }

  if (!Number.isSafeInteger(feeBps) || feeBps < 0 || feeBps > MAX_FEE_BPS) {
    throw new RangeError("feeBps must be an integer from 0 to 10000");
  }

  const feeAmount = (amountIn * BigInt(feeBps)) / BASIS_POINTS_DENOMINATOR;

  return {
    amountIn,
    feeAmount,
    amountAfterFee: amountIn - feeAmount,
  };
}
