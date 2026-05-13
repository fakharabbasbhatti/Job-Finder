import React, { useState, useEffect } from 'react';
import { 
  HiPlus, 
  HiSearch, 
  HiOutlineDownload, 
  HiOutlineX, 
  HiTrendingUp, 
  HiTrendingDown 
} from 'react-icons/hi';
import { IoWallet, IoArrowUpCircle, IoArrowDownCircle } from 'react-icons/io5';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ExpenseTracker = () => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finflow_ultra_v2');
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('General');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const categories = ['General', 'Food', 'Salary', 'Rent', 'Shopping', 'Health', 'Travel'];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  useEffect(() => {
    localStorage.setItem('finflow_ultra_v2', JSON.stringify(transactions));
  }, [transactions]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text || !amount) return;
    const newTx = {
      id: Date.now(),
      text,
      amount: +amount,
      category,
      date: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
    };
    setTransactions([newTx, ...transactions]);
    setText(''); setAmount(''); setCategory('General');
  };

  const deleteTx = (id) => setTransactions(transactions.filter(t => t.id !== id));
  
  const downloadReport = () => {
    const csvContent = "data:text/csv;charset=utf-8,Date,Title,Category,Amount\n" 
      + transactions.map(t => `${t.date},${t.text},${t.category},${t.amount}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "finflow_report.csv");
    document.body.appendChild(link);
    link.click();
  };

  const income = transactions.filter(t => t.amount > 0).reduce((acc, t) => acc + t.amount, 0);
  const expense = Math.abs(transactions.filter(t => t.amount < 0).reduce((acc, t) => acc + t.amount, 0));
  const balance = income - expense;
  const expensePercentage = income > 0 ? Math.min((expense / income) * 100, 100) : 0;
  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.text.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase());
    if (filter === 'Income') return matchesSearch && t.amount > 0;
    if (filter === 'Expense') return matchesSearch && t.amount < 0;
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#050507] text-gray-100 p-3 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Nav - Flex Wrap for Mobile */}
        <nav className="flex flex-wrap justify-between items-center gap-4 mb-8 md:mb-10" data-aos="fade-down">
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tighter italic text-cyan-500 uppercase">Finflow <span className="text-white">Pro</span></h1>
            <div className="h-1 w-10 bg-cyan-500 rounded-md"></div>
          </div>
          <button onClick={downloadReport} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-md border border-white/10 transition-all text-[10px] md:text-xs font-bold tracking-widest uppercase">
            <HiOutlineDownload className="text-lg" /> Export
          </button>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Balance Card */}
            <div className="bg-gradient-to-br from-gray-900 to-black p-6 md:p-8 rounded-md border border-white/10 shadow-2xl relative overflow-hidden" data-aos="zoom-in">
              <div className="relative z-10">
                <p className="text-gray-500 uppercase tracking-widest text-[9px] md:text-[10px] font-black mb-2">Available Balance</p>
                <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">${balance.toLocaleString()}</h2>
                
                <div className="mb-6 md:mb-8 bg-white/5 h-1.5 rounded-md overflow-hidden">
                  <div className="h-full bg-cyan-500 transition-all duration-1000" style={{ width: `${100 - expensePercentage}%` }}></div>
                </div>

                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div className="bg-white/5 p-3 md:p-4 rounded-md border border-white/5">
                    <div className="flex items-center gap-2 mb-1">
                      <IoArrowUpCircle className="text-emerald-400 text-lg md:text-xl" />
                      <span className="text-[9px] text-gray-500 font-bold uppercase">Income</span>
                    </div>
                    <p className="text-sm md:text-lg font-black text-emerald-400">+${income}</p>
                  </div>
                  <div className="bg-white/5 p-3 md:p-4 rounded-md border border-white/5">
                    <div className="flex items-center gap-2 mb-1">
                      <IoArrowDownCircle className="text-rose-400 text-lg md:text-xl" />
                      <span className="text-[9px] text-gray-500 font-bold uppercase">Expense</span>
                    </div>
                    <p className="text-sm md:text-lg font-black text-rose-400">-${expense}</p>
                  </div>
                </div>
              </div>
              <IoWallet className="absolute -right-10 -bottom-10 text-white/[0.02] text-[150px] md:text-[250px] -rotate-12" />
            </div>

            {/* Entry Form */}
            <div className="bg-[#0f0f13] border border-white/5 p-6 md:p-8 rounded-md" data-aos="fade-up">
              <form onSubmit={handleAdd} className="space-y-4">
                <input 
                  type="text" placeholder="Title..." value={text} onChange={(e) => setText(e.target.value)}
                  className="w-full bg-black border border-white/10 p-3.5 rounded-md outline-none focus:border-cyan-500 transition-all text-sm"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input 
                    type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-black border border-white/10 p-3.5 rounded-md outline-none focus:border-cyan-500 transition-all text-sm"
                  />
                  <select 
                    value={category} onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-black border border-white/10 p-3.5 rounded-md outline-none focus:border-cyan-500 transition-all text-sm text-gray-400"
                  >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <button className="w-full bg-white text-black font-black py-3.5 rounded-md hover:bg-cyan-500 hover:text-white transition-all uppercase tracking-widest text-[10px]">
                  Update Ledger
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Quick Stats - Row for Mobile */}
            <div className="grid grid-cols-3 gap-3 md:gap-4" data-aos="fade-down">
               <div className="bg-[#0f0f13] p-3 md:p-5 rounded-md border border-white/5 text-center">
                  <p className="text-[8px] md:text-[9px] text-gray-500 font-black uppercase mb-1">Savings</p>
                  <p className="text-sm md:text-xl font-black text-cyan-500">{savingsRate}%</p>
               </div>
               <div className="bg-[#0f0f13] p-3 md:p-5 rounded-md border border-white/5 text-center">
                  <p className="text-[8px] md:text-[9px] text-gray-500 font-black uppercase mb-1">Logs</p>
                  <p className="text-sm md:text-xl font-black">{transactions.length}</p>
               </div>
               <div className="bg-[#0f0f13] p-3 md:p-5 rounded-md border border-white/5 text-center">
                  <p className="text-[8px] md:text-[9px] text-gray-500 font-black uppercase mb-1">Avg Spend</p>
                  <p className="text-sm md:text-xl font-black text-rose-500">${transactions.length > 0 ? (expense / transactions.length).toFixed(0) : 0}</p>
               </div>
            </div>

            {/* List */}
            <div className="bg-[#0f0f13] border border-white/5 p-5 md:p-8 rounded-md min-h-[400px]" data-aos="fade-left">
              <div className="flex flex-col gap-4 mb-8">
                <div className="relative">
                  <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                  <input 
                    type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-black border border-white/10 pl-12 pr-4 py-3 rounded-md outline-none focus:border-cyan-500 text-xs"
                  />
                </div>
                <div className="flex bg-black p-1 rounded-md border border-white/5 overflow-x-auto no-scrollbar">
                  {['All', 'Income', 'Expense'].map((f) => (
                    <button 
                      key={f} onClick={() => setFilter(f)}
                      className={`flex-1 min-w-[70px] px-3 py-2 rounded-md text-[9px] md:text-[10px] font-black transition-all ${filter === f ? 'bg-cyan-500 text-black' : 'text-gray-500'}`}
                    >
                      {f.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {filteredTransactions.map((t) => (
                  <div key={t.id} className="flex justify-between items-center bg-white/[0.02] border border-white/5 p-3 md:p-4 rounded-md hover:border-cyan-500/30 transition-all">
                    <div className="flex gap-3 md:gap-4 items-center">
                      <div className={`p-2.5 md:p-3 rounded-md ${t.amount > 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                        {t.amount > 0 ? <HiTrendingUp className="text-sm" /> : <HiTrendingDown className="text-sm" />}
                      </div>
                      <div>
                        <p className="font-bold text-xs md:text-sm">{t.text}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[8px] bg-white/5 px-1.5 py-0.5 rounded-sm text-gray-500 font-bold uppercase">{t.category}</span>
                          <span className="text-[8px] text-gray-700 font-bold">{t.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`font-black text-sm md:text-lg ${t.amount > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {t.amount > 0 ? `+${t.amount}` : t.amount}
                      </span>
                      <button onClick={() => deleteTx(t.id)} className="text-gray-700 hover:text-rose-500">
                        <HiOutlineX size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseTracker;