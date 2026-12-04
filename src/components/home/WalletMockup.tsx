import { ArrowDownLeft, ArrowLeftRight, ArrowUpRight, Bell, Menu } from "lucide-react";

export type WalletScreen = "balance" | "bills" | "activity";

const activity = [
  { name: "James Wilson", amount: "+$350.00" },
  { name: "Northstar Market", amount: "−$42.80" },
  { name: "Spotify Premium", amount: "−$10.99" },
  { name: "Maya Chen", amount: "+$120.00" },
];
const quickActions = [ArrowUpRight, ArrowDownLeft, ArrowLeftRight, Menu];

function Transaction({ name, amount }: { name: string; amount: string }) {
  return (
    <div className="my-[5px] flex items-center gap-[7px] rounded-lg bg-white px-[6px] py-[7px]">
      <span className="grid size-[26px] place-items-center rounded-[7px] bg-[#eff3f7]"><ArrowDownLeft size={17} /></span>
      <span className="flex min-w-0 flex-1 flex-col gap-[3px]"><strong className="text-[7px] font-semibold">{name}</strong><small className="text-[6px] text-[#83909c]">Today · Payment</small></span>
      <b className={`text-[7px] ${amount.startsWith("+") ? "text-[#1c9d63]" : ""}`}>{amount}</b>
    </div>
  );
}

export default function WalletMockup({ screen = "balance", large = false }: { screen?: WalletScreen; large?: boolean }) {
  const phone = large
    ? "absolute left-1/2 top-0 h-[490px] w-[260px] -translate-x-1/2 overflow-hidden rounded-[39px] border-[5px] border-[#272d35] bg-[#161a20] p-2 shadow-[0_12px_22px_#123d6640]"
    : "absolute left-1/2 top-[30px] h-[416px] w-[220px] -translate-x-1/2 overflow-hidden rounded-[34px] border-4 border-[#272d35] bg-[#161a20] p-2 shadow-[0_12px_22px_#123d6640] max-[620px]:top-[22px] max-[620px]:h-[400px] max-[620px]:w-[205px]";
  const screenPadding = large ? "px-[15px] pt-[25px]" : "px-[11px] pt-[18px]";

  return (
    <div className={`relative h-full w-full ${large ? "" : "phone-scene"}`} aria-label="Payzon wallet app preview">
      <div className={phone}>
        <div className={`h-full overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#c7e7f8_0%,#f4f5f5_42%,#f8f8f8_100%)] pb-3 text-[#172130] ${screenPadding} ${screen !== "balance" ? "pt-[22px]" : ""} ${large ? "rounded-[29px] pb-[12px]" : ""}`}>
          <div className="flex justify-between px-[5px] text-[8px] font-bold"><span>9:41</span><span>▮▮ ◉ ▰</span></div>
          <div className={`mx-[3px] mt-4 mb-[22px] flex items-center gap-[7px] ${screen !== "balance" ? "mb-[21px]" : ""} ${large ? "mt-[21px]" : ""}`}>
            <div className={`grid size-[25px] place-items-center rounded-lg bg-[linear-gradient(140deg,#9d715e,#e5bd9a)] text-[8px] text-white ${large ? "size-[30px] text-[9px]" : ""}`}>P</div>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5"><small className={`text-[6px] text-[#677b87] ${large ? "text-[7px]" : ""}`}>Welcome back</small><strong className={`text-[9px] ${large ? "text-[10px]" : ""}`}>Alex Morgan</strong></div>
            <Bell size={large ? 19 : 17} />
          </div>

          {screen === "balance" ? (
            <>
              <p className={`mx-1 mb-1.5 mt-0 text-[13px] font-semibold ${large ? "mt-[18px] text-[17px]" : ""}`}>Total Balance</p>
              <div className={`mx-1 my-[5px] text-[25px] font-semibold tracking-[-1.1px] ${large ? "text-[32px]" : ""}`}>$36,280<span className="text-[15px]">.00</span></div>
              <div className={`border-b border-[#ccd5db] px-1 pb-[13px] text-[7px] text-[#73818a] ${large ? "pb-[17px] text-[8px]" : ""}`}>Payzon Debit <span className="ml-[5px]">•• 2365</span><span className="ml-[6px] tracking-[-4px] text-[10px] text-[#ed514c]">●●</span></div>
              <div className={`my-3 mb-[18px] flex justify-between ${large ? "my-4 mb-[22px]" : ""}`}>
                {quickActions.map((Icon, index) => (
                  <span className="flex flex-col items-center gap-1 text-[6px]" key={index}><Icon className={`size-7 rounded-full bg-white p-[7px] ${large ? "size-[34px] p-[9px]" : ""}`} />{["Send", "Receive", "Transfer", "More"][index]}</span>
                ))}
              </div>
              <p className="mx-[3px] mb-[7px] mt-0 flex justify-between text-[9px] font-semibold">Recent activity <small className="text-[7px] font-medium text-[#087ef5]">See all</small></p>
              <Transaction name="Coffee House" amount="−$8.50" />
            </>
          ) : screen === "bills" ? (
            <>
              <p className="mx-1 mb-1.5 mt-0 text-[13px] font-semibold">Bill payments</p>
              <div className="mx-[3px] my-[15px] mb-[22px] flex justify-between">
                {["💡", "▦", "⌂", "◉"].map((icon, index) => <span className="flex w-10 flex-col items-center gap-[7px] rounded-[9px] bg-white/80 px-[3px] py-2 text-[13px] text-[#087ef5]" key={icon}>{icon}<small className="text-[6px] text-[#677487]">{["Utilities", "Internet", "Rent", "More"][index]}</small></span>)}
              </div>
              <p className="mx-[3px] mb-[7px] mt-0 text-[9px] font-semibold">Due this week</p>
              {[{ icon: "⚡", name: "Electric Co.", due: "Due in 2 days", amount: "$84.20" }, { icon: "◉", name: "Stream Plus", due: "Due tomorrow", amount: "$14.99" }].map((bill, index) => (
                <div className="my-2 flex items-center gap-[7px] rounded-lg bg-white px-[6px] py-[9px]" key={bill.name}>
                  <b className={`grid h-7 w-[26px] place-items-center rounded-[7px] bg-[#fff4db] text-[#f1ad34] ${index ? "bg-[#f1eaff] text-[#966cf1]" : ""}`}>{bill.icon}</b>
                  <span className="flex min-w-0 flex-1 flex-col gap-[3px]"><strong className="text-[7px]">{bill.name}</strong><small className="text-[6px] text-[#88939e]">{bill.due}</small></span>
                  <b className="text-[7px]">{bill.amount}</b>
                </div>
              ))}
              <button className="mt-[10px] w-full rounded-[9px] bg-[#087ef5] p-2 text-[8px] text-white">Pay all bills</button>
            </>
          ) : (
            <>
              <p className="mx-1 mb-1.5 mt-0 text-[13px] font-semibold">Transactions</p>
              {activity.map((item) => <Transaction key={item.name} {...item} />)}
            </>
          )}
        </div>
        {!large && <div className="absolute top-[5px] left-1/2 z-[2] h-[17px] w-[87px] -translate-x-1/2 rounded-b-[14px] bg-[#171b21]" />}
      </div>
    </div>
  );
}
