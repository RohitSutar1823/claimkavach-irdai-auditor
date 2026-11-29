import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle, Search, Filter, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function FlaggedItemsTable({ auditedLineItems = [] }) {
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItemId, setExpandedItemId] = useState(null);

  const fmt = (num) => '₹' + Number(num || 0).toLocaleString('en-IN');

  const filteredItems = auditedLineItems.filter((item) => {
    // Status filter
    if (filterStatus !== 'ALL' && item.status !== filterStatus) {
      return false;
    }
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.description?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q) ||
        item.list?.toLowerCase().includes(q) ||
        item.department?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const redCount = auditedLineItems.filter(i => i.status === 'RED').length;
  const amberCount = auditedLineItems.filter(i => i.status === 'AMBER').length;
  const greenCount = auditedLineItems.filter(i => i.status === 'GREEN').length;

  const toggleExpand = (id) => {
    setExpandedItemId(expandedItemId === id ? null : id);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 tracking-tight">
            Itemized Line Item Audit & IRDAI Classification
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Every charge matched deterministically against IRDAI Master Circular Non-Payable & Subsumed schedules
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
          <button
            onClick={() => setFilterStatus('ALL')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
              filterStatus === 'ALL'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            All ({auditedLineItems.length})
          </button>
          <button
            onClick={() => setFilterStatus('RED')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1 ${
              filterStatus === 'RED'
                ? 'bg-rose-600 text-white'
                : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200'
            }`}
          >
            <span>Red: Non-Payable</span>
            <span className="bg-rose-200/60 px-1.5 py-0.2 rounded-full text-[10px]">{redCount}</span>
          </button>
          <button
            onClick={() => setFilterStatus('AMBER')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1 ${
              filterStatus === 'AMBER'
                ? 'bg-amber-600 text-white'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'
            }`}
          >
            <span>Amber: Room Rent</span>
            <span className="bg-amber-200/60 px-1.5 py-0.2 rounded-full text-[10px]">{amberCount}</span>
          </button>
          <button
            onClick={() => setFilterStatus('GREEN')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1 ${
              filterStatus === 'GREEN'
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
            }`}
          >
            <span>Green: Payable</span>
            <span className="bg-emerald-200/60 px-1.5 py-0.2 rounded-full text-[10px]">{greenCount}</span>
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative mb-4">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter by description (e.g. gloves, RMO, diet, consultation)..."
          className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100/80 text-slate-700 font-bold border-b border-slate-200">
              <th className="py-2.5 px-3 w-12 text-center">Status</th>
              <th className="py-2.5 px-3">Line Item Description</th>
              <th className="py-2.5 px-3 w-32">Category / Dept</th>
              <th className="py-2.5 px-3 w-28 text-right">Amount (₹)</th>
              <th className="py-2.5 px-3 w-40">IRDAI Schedule</th>
              <th className="py-2.5 px-3 w-20 text-center">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-8 text-center text-slate-400">
                  No line items found matching your filter criteria.
                </td>
              </tr>
            ) : (
              filteredItems.map((item, idx) => {
                const isExpanded = expandedItemId === item.id;
                const isRed = item.status === 'RED';
                const isAmber = item.status === 'AMBER';
                const isGreen = item.status === 'GREEN';

                return (
                  <React.Fragment key={item.id || idx}>
                    <tr
                      className={`hover:bg-slate-50 transition-colors ${
                        isExpanded ? 'bg-slate-50/80' : ''
                      }`}
                    >
                      {/* Status Icon */}
                      <td className="py-3 px-3 text-center">
                        {isRed && (
                          <span title="IRDAI Non-Payable / Subsumed">
                            <ShieldAlert className="w-4 h-4 text-rose-600 inline" />
                          </span>
                        )}
                        {isAmber && (
                          <span title="Proportionate Deduction Risk">
                            <AlertTriangle className="w-4 h-4 text-amber-600 inline" />
                          </span>
                        )}
                        {isGreen && (
                          <span title="Verified Payable">
                            <CheckCircle className="w-4 h-4 text-emerald-600 inline" />
                          </span>
                        )}
                      </td>

                      {/* Description */}
                      <td className="py-3 px-3">
                        <div className="font-semibold text-slate-900">{item.description}</div>
                        {isRed && (
                          <div className="text-[11px] text-rose-700 font-medium mt-0.5">
                            Subsumed overhead billed separately
                          </div>
                        )}
                        {isAmber && (
                          <div className="text-[11px] text-amber-700 font-medium mt-0.5">
                            Affected by room rent sub-limit
                          </div>
                        )}
                      </td>

                      {/* Category */}
                      <td className="py-3 px-3 text-slate-600">
                        <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px]">
                          {item.category || item.department}
                        </span>
                      </td>

                      {/* Amount */}
                      <td className="py-3 px-3 text-right">
                        <span className={`font-bold ${isRed ? 'text-rose-700 font-extrabold' : 'text-slate-800'}`}>
                          {fmt(item.amount)}
                        </span>
                      </td>

                      {/* IRDAI Schedule */}
                      <td className="py-3 px-3">
                        {item.list && item.list !== 'Payable' ? (
                          <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                            isRed ? 'bg-rose-100 text-rose-800 border border-rose-200' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {item.list}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">Payable</span>
                        )}
                      </td>

                      {/* Toggle Details */}
                      <td className="py-3 px-3 text-center">
                        <button
                          onClick={() => toggleExpand(item.id)}
                          className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/60 transition-colors"
                          title="View IRDAI rule explanation and dispute rationale"
                        >
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </td>
                    </tr>

                    {/* Expanded Drawer */}
                    {isExpanded && (
                      <tr className="bg-slate-50/90 text-xs">
                        <td colSpan="6" className="py-3 px-6">
                          <div className="border-l-2 border-emerald-500 pl-3 py-1 space-y-1.5">
                            <div>
                              <strong className="text-slate-800">Regulatory Citation:</strong>{' '}
                              <span className="text-slate-700">{item.legalReference || 'IRDAI Master Circular on Standardization of Health Insurance Contracts'}</span>
                            </div>
                            <div>
                              <strong className="text-slate-800">Audit Finding:</strong>{' '}
                              <span className="text-slate-600">{item.explanation}</span>
                            </div>
                            {item.disputeAction && (
                              <div>
                                <strong className="text-emerald-800 font-semibold">Hospital Dispute Action:</strong>{' '}
                                <span className="text-slate-700 font-medium">{item.disputeAction}</span>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
