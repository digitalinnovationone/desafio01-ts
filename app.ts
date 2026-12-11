import { BonusAccount } from './class/BonusAccount'
import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
peopleAccount.deposit(100)
peopleAccount.withdraw(25)
console.log(`${peopleAccount.getName()}: R$ ${peopleAccount.getBalance()}`)

const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
companyAccount.deposit(500)
companyAccount.getLoan(1000)
console.log(`${companyAccount.getName()}: R$ ${companyAccount.getBalance()}`)

const bonusAccount: BonusAccount = new BonusAccount('Bonus', 30)
bonusAccount.deposit(100)
console.log(`${bonusAccount.getName()}: R$ ${bonusAccount.getBalance()}`)