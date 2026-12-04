import { ArrowDownLeft, ArrowLeftRight, ArrowUpRight, Bell, Menu } from "lucide-react";

export type WalletScreen = "balance" | "bills" | "activity";
const activity = [{ name: "James Wilson", amount: "+$350.00" }, { name: "Northstar Market", amount: "−$42.80" }, { name: "Spotify Premium", amount: "−$10.99" }, { name: "Maya Chen", amount: "+$120.00" }];

function Transaction({ name, amount }: { name: string; amount: string }) {
  return <div className="transaction"><span className="transaction-icon"><ArrowDownLeft size={17} /></span><span><strong>{name}</strong><small>Today · Payment</small></span><b className={amount.startsWith("+") ? "positive" : ""}>{amount}</b></div>;
}

export default function WalletMockup({ screen = "balance" }: { screen?: WalletScreen }) {
  return <div className={`phone-scene phone-${screen}`} aria-label="Derméa wallet app preview"><div className="phone"><div className="phone-screen"><div className="phone-status"><span>9:41</span><span>▮▮ ◉ ▰</span></div><div className="phone-top"><div className="avatar">DR</div><div><small>Welcome back</small><strong>Alex Morgan</strong></div><Bell size={17} /></div>
    {screen === "balance" ? <><p className="screen-label">Total Balance</p><div className="balance">$36,280<span>.00</span></div><div className="card-meta">Derméa Debit <span>•• 2365</span><span className="mastercard">●●</span></div><div className="quick-actions"><span><ArrowUpRight />Send</span><span><ArrowDownLeft />Receive</span><span><ArrowLeftRight />Transfer</span><span><Menu />More</span></div><p className="screen-label recent-title">Recent activity <small>See all</small></p><Transaction name="Coffee House" amount="−$8.50" /></> : screen === "bills" ? <><p className="screen-label">Bill payments</p><div className="bill-categories"><span>💡<small>Utilities</small></span><span>▦<small>Internet</small></span><span>⌂<small>Rent</small></span><span>◉<small>More</small></span></div><p className="screen-label recent-title">Due this week</p><div className="bill-row"><b className="bill-icon">⚡</b><span><strong>Electric Co.</strong><small>Due in 2 days</small></span><b>$84.20</b></div><div className="bill-row"><b className="bill-icon lilac">◉</b><span><strong>Stream Plus</strong><small>Due tomorrow</small></span><b>$14.99</b></div><button className="screen-button">Pay all bills</button></> : <><p className="screen-label">Transactions</p>{activity.map((item) => <Transaction key={item.name} {...item} />)}</>}
  </div></div><div className="phone-island" /></div>;
}
