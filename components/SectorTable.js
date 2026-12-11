'use client';
import { useState } from 'react';
import { inr } from '@/lib/util';

/** Sector-wise PMKVY figures, filterable by district. */
export default function SectorTable({ sectors, districts }) {
  const [d, setD] = useState('');
  const rows = sectors.filter((r) => !d || r.districts === 'All districts' || (r.districts || '').split(/,\s*/).includes(d));
  const sum = rows.reduce((a, r) => a + Number(r.candidates || 0), 0);
  const max = Math.max(1, ...sectors.map((r) => Number(r.candidates || 0)));
  return (
    <>
      <div className="filter-row">
        <div className="field-inline">
          <label htmlFor="districtSel">District</label>
          <select className="sel" id="districtSel" value={d} onChange={(e) => setD(e.target.value)}>
            <option value="">All districts</option>
            {districts.map((x) => <option key={x}>{x}</option>)}
          </select>
        </div>
        <span className="count" aria-live="polite">{d ? `${rows.length} of ${sectors.length} sectors run in ${d}` : `${rows.length} sectors`}</span>
      </div>
      <div className="scroll">
        <table className="stack" id="sectorTable">
          <thead><tr><th>Sector</th><th className="n">Candidates</th><th>Districts covered</th><th>Job roles conducted</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td data-l="Sector"><strong>{r.sector}</strong></td>
                <td className="n" data-l="Candidates">{inr(r.candidates)}<span className="bar-wrap"><span className="bar" style={{ '--w': Math.max(0.04, r.candidates / max) }} /></span></td>
                <td data-l="Districts covered">{r.districts}</td>
                <td data-l="Job roles conducted">{r.job_roles}</td>
              </tr>
            ))}
            <tr className="total"><td data-l="">{d ? `Total for sectors in ${d}` : 'Total'}</td><td className="n" data-l="Candidates">{inr(sum)}</td><td data-l="" /><td data-l="" /></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
