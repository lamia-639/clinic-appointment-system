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
  return strategy.apply(fee);
}

module.exports = { calculateBill, NoDiscount, SeniorDiscount, StudentDiscount };