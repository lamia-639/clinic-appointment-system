class NoDiscount {
  apply(fee) {
    return fee;
  }
}

class SeniorDiscount {
  apply(fee) {
    return fee * 0.8; // 20 percent off
  }
}
class StudentDiscount {
  apply(fee) {
    return fee * 0.9; // 10 percent off
  }
}
function calculateBill(fee, strategy) {
  if (typeof fee !== 'number' || fee < 0) {
    throw new Error('Fee must be a number of zero or more');
  }
  return strategy.apply(fee);
}

module.exports = { calculateBill, NoDiscount, SeniorDiscount, StudentDiscount };