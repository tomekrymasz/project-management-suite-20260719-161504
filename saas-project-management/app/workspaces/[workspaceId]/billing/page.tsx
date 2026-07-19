import React from 'react'
import { CreditCard, CheckCircle2, ShieldAlert } from 'lucide-react'

export default function WorkspaceBillingPage() {
  const tiers = [
    { name: 'Standard Suite', price: '$29', features: ['10 Operator nodes', '3 Project Pipelines', 'Encryption streams'] },
    { name: 'Enterprise Suite', price: '$149', features: ['Unlimited node assignments', 'Custom compiled automation rules', 'Audit-log streaming support'], current: true },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-white flex items-center space-x-2">
          <CreditCard className="w-6 h-6 text-indigo-500" />
          <span>Billing & Account Subscriptions</span>
        </h2>
        <p className="text-sm text-slate-400 mt-1">Manage corporate plan parameters and transactional details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {tiers.map((tier) => (
          <div key={tier.name} className={`p-6 rounded-2xl border ${
            tier.current ? 'border-indigo-500 bg-indigo-950/20' : 'border-slate-800 bg-slate-900'
          } flex flex-col justify-between`}>
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-white text-lg">{tier.name}</h3>
                {tier.current && (
                  <span className="text-[10px] bg-indigo-600 text-white font-bold uppercase px-2.5 py-1 rounded-full">
                    Active Environment Plan
                  </span>
                )}
              </div>
              <p className="text-3xl font-black text-white">{tier.price} <span className="text-xs text-slate-500 font-semibold">/ month</span></p>
              <ul className="space-y-2.5 mt-6">
                {tier.features.map((f) => (
                  <li key={f} className="text-xs text-slate-300 flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
