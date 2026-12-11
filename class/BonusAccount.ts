import { DioAccount } from "./DioAccount"

export class BonusAccount extends DioAccount {
  deposit = (amount: number): void => {
    this.addBalance(amount)
    this.addBalance(10)
  }
}
