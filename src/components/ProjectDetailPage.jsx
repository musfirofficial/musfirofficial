import React, { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import ContactLine from "./ContactLine.jsx";
import Footer from "./Footer.jsx";

export default function ProjectDetailPage({ project, onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [project]);

  if (!project) return null;

  const isStockSphere = project.id === "stocksphere";

  return (
    <div className="min-h-screen bg-[#faf9f8] text-[#161616] flex flex-col font-sans selection:bg-neutral-900 selection:text-white animate-fadeIn">
      <main className="w-full mx-auto px-5 sm:px-8 md:px-12 lg:px-16 flex-1 flex flex-col pt-8 sm:pt-12">
        {/* Top Header Row: '← Back to Works' and name matching Contact size (text-lg sm:text-3xl font-bold) */}
        <div className="flex items-center justify-between pb-8 sm:pb-12 font-sans">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-2 font-bold text-neutral-950 text-lg sm:text-3xl tracking-tight hover:text-neutral-500 transition-colors cursor-pointer"
          >
            <span className="transform group-hover:-translate-x-1.5 transition-transform inline-block font-normal">
              ←
            </span>
            <span>Back to Works</span>
          </button>

          <span className="font-bold text-neutral-950 text-lg sm:text-3xl tracking-tight">
            Musfir Thahir
          </span>
        </div>

        {/* Section Label */}
        <div className="pt-4 sm:pt-6">
          <div className="flex items-center justify-between">
            <span className="text-xl sm:text-3xl font-sans font-semibold text-neutral-950 tracking-tight">
              Case Study • {project.title}
            </span>
            <span className="text-sm sm:text-lg font-mono text-neutral-500 uppercase tracking-wider">
              {project.period || "2024"}
            </span>
          </div>
          <div className="w-full border-t border-neutral-300/80 mt-3 sm:mt-5" />
        </div>

        {/* Main Big Statement: exact same style, font (Crimson Pro), size, leading and full width as Hero & About */}
        <div className="my-8 sm:my-14 w-full">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[68px] xl:text-[76px] text-neutral-900 leading-[1.12] sm:leading-[1.1] tracking-[-0.025em] w-full">
            {isStockSphere
              ? "StockSphere: Problem Analysis & Solution Architecture"
              : `${project.title}: System Architecture & Technical Specifications`}
          </h1>
        </div>

        {/* Document Metadata Badges */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-12 font-sans text-sm sm:text-base">
          <span className="px-3.5 py-1.5 rounded-full bg-neutral-200/80 text-neutral-900 font-medium">
            Document Version: 1.0.0
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-neutral-200/80 text-neutral-900 font-medium">
            {project.badge || "Enterprise Platform"}
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-neutral-200/80 text-neutral-900 font-medium">
            Technical Review &amp; Architecture
          </span>
          {project.buttonUrl && (
            <a
              href={project.buttonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 font-bold text-neutral-950 hover:text-neutral-500 transition-colors"
            >
              <span>{project.buttonType === "website" ? "Visit Website" : "View Repository"}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          )}
        </div>

        {/* Project Visual Banner (Full Width, No Mac border as requested) */}
        <div className="w-full aspect-[16/9] sm:aspect-[21/9] bg-[#f0ede6] rounded-2xl md:rounded-3xl border border-neutral-300/80 overflow-hidden shadow-sm relative group mb-12 sm:mb-16">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center group-hover:scale-[1.015] transition-transform duration-500 ease-out"
          />
        </div>

        {/* ========================================================
            STOCKSPHERE FULL DOCUMENTATION (Headings + Paragraphs)
           ======================================================== */}
        {isStockSphere ? (
          <div className="w-full">
            {/* Section 1 */}
            <section className="mb-14 sm:mb-20">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                1. Introduction
              </h2>
              <div className="font-sans text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal space-y-6 sm:space-y-8">
                <p>
                  Modern commerce, wholesale distribution, and multi-channel retail operations demand strict synchronization between physical stock movements, procurement pipelines, supplier agreements, and financial valuations. <strong className="text-neutral-950 font-semibold">StockSphere</strong> is an enterprise-grade inventory, procurement, and warehouse operations management platform designed to eliminate operational blind spots, prevent stockouts and dead stock, automate replenishment workflows, and enforce strict role-based audit governance.
                </p>
                <p>
                  This document articulates the industry problem space, analyzes existing supply chain pain points, details the proposed platform solution, defines functional scope, identifies key organizational stakeholders, and documents technical and business operational constraints.
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                2. Background &amp; Industry Context
              </h2>
              <div className="font-sans text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal space-y-6 sm:space-y-8">
                <p>
                  In traditional inventory management environments, organizations often rely on disparate spreadsheets, fragmented billing software, or antiquated desktop databases. As businesses scale their product catalogs into hundreds or thousands of SKUs across multiple suppliers and warehouses, these legacy approaches fail to maintain consistency.
                </p>
                <p className="font-medium text-neutral-950">
                  Critical supply chain challenges arise:
                </p>
                <ul className="space-y-4 sm:space-y-5 pl-6 sm:pl-8 list-disc">
                  <li>
                    <strong className="text-neutral-950 font-semibold">Batch Non-Traceability:</strong> Inability to track stock batches, lot numbers, purchase prices, and expiration dates leads to inaccurate gross margin calculations and spoilage of perishable goods.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Disconnected Procurement:</strong> Purchase orders are negotiated and communicated over email or paper, leading to discrepancies between ordered quantities, agreed supplier rates, and warehouse receipts.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Supplier Volatility:</strong> Lack of supplier performance tracking, primary/secondary supplier assignments, and negotiated item-level cost tracking leads to procurement overspending.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Stock Inconsistencies &amp; Audit Deficits:</strong> Disorganized stock adjustments and untracked write-offs obscure shrinkage, theft, and warehouse variances.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                3. Problem Statement
              </h2>
              <div className="font-sans text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal space-y-6 sm:space-y-8">
                <p>
                  Organizations operating without a centralized, transaction-backed inventory ledger suffer from four acute systemic failures:
                </p>
                <ol className="space-y-5 sm:space-y-6 pl-6 sm:pl-8 list-decimal">
                  <li>
                    <strong className="text-neutral-950 font-semibold">Stockout Disruption &amp; Capital Over-Allocation:</strong> Without automated health thresholds (Low Stock, Out of Stock), businesses either run out of high-demand items or tie up excessive working capital in slow-moving items.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Untracked Cost Fluctuations:</strong> Product unit costs change across shipments due to supplier price adjustments and inflation. Without lot-based batch tracking and FIFO (First-In, First-Out) cost deduction, profit margins and asset valuations are mathematically distorted.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Operational Disconnect in Purchase Order Fulfillment:</strong> Goods received at the loading dock often differ from purchase orders in quantity, expiration date, or unit cost, leading to invoice disputes and unrecorded surpluses/deficits.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Lack of Operational Accountability:</strong> Multiple operators (sales clerks, warehouse staff, store managers) manipulate stock without immutable audit logs or role-restricted permissions, creating vulnerability to internal shrinkage.
                  </li>
                </ol>
              </div>
            </section>

            {/* Section 4 */}
            <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                4. Existing Challenges &amp; Operational Inefficiencies
              </h2>
              <div className="overflow-x-auto my-6 sm:my-8 border-t border-b border-neutral-300">
                <table className="w-full text-left font-sans">
                  <thead>
                    <tr className="border-b border-neutral-300">
                      <th className="py-4 px-3 sm:px-5 text-sm sm:text-base font-bold text-neutral-950 uppercase tracking-wider">
                        Operational Domain
                      </th>
                      <th className="py-4 px-3 sm:px-5 text-sm sm:text-base font-bold text-neutral-950 uppercase tracking-wider">
                        Traditional / Manual Process
                      </th>
                      <th className="py-4 px-3 sm:px-5 text-sm sm:text-base font-bold text-neutral-950 uppercase tracking-wider">
                        Inefficiency / Vulnerability
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    <tr>
                      <td className="py-4 px-3 sm:px-5 text-base sm:text-xl font-semibold text-neutral-950 align-top">
                        Stock Tracking
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Spreadsheets or disconnected POS terminals
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        High human error, concurrency conflicts, negative stock errors, lack of historical ledgers.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-3 sm:px-5 text-base sm:text-xl font-semibold text-neutral-950 align-top">
                        Procurement
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Ad-hoc phone calls and physical purchase notes
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        No formal status lifecycle (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Draft</code> → <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Approved</code> → <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Received</code>), unverified shipments.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-3 sm:px-5 text-base sm:text-xl font-semibold text-neutral-950 align-top">
                        Supplier Agreements
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Static price lists in email threads
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Missing primary vs. secondary supplier intelligence; inability to compare negotiated supplier rates.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-3 sm:px-5 text-base sm:text-xl font-semibold text-neutral-950 align-top">
                        Stock Health Monitoring
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Periodic manual physical audits
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Reactive discovery of stockouts after customer orders fail; undetected expiration of goods.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-3 sm:px-5 text-base sm:text-xl font-semibold text-neutral-950 align-top">
                        Security &amp; Access
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Shared accounts or unrestricted access
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Inability to restrict junior staff from editing costs or approving POs; lack of user attribution.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-3 sm:px-5 text-base sm:text-xl font-semibold text-neutral-950 align-top">
                        Business Reporting
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Manual month-end Excel compilation
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Time-consuming data aggregation; delayed business intelligence; lack of audit exportability.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 5 */}
            <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                5. Proposed Solution: StockSphere Platform
              </h2>
              <div className="font-sans text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal space-y-6 sm:space-y-8">
                <p>
                  StockSphere provides a centralized, cloud-native web platform that automates the entire inventory and procurement lifecycle through a resilient, transaction-backed architecture.
                </p>

                {/* Architecture ASCII Diagram */}
                <div className="my-8 sm:my-12 bg-neutral-950 text-neutral-100 p-5 sm:p-8 rounded-2xl md:rounded-3xl overflow-x-auto shadow-xl border border-neutral-800">
                  <pre className="font-mono text-xs sm:text-sm md:text-base leading-relaxed tracking-tight select-all">
{`┌─────────────────────────────────────────────────────────────────────────────┐
│                           StockSphere Solution Core                         │
└─────────────────────────────────────────────────────────────────────────────┘
          │                                 │                               │
          ▼                                 ▼                               ▼
┌──────────────────┐             ┌─────────────────────┐         ┌─────────────────────┐
│ Multi-Role RBAC  │             │   Batch-Aware FIFO  │         │ Automated Workflow  │
│ & Audit Logging  │             │   Inventory Ledger  │         │ Engine & Analytics  │
├──────────────────┤             ├─────────────────────┤         ├─────────────────────┤
│ • Admin          │             │ • 7 Transaction Typ │         │ • Health Monitoring │
│ • Manager        │             │ • Lot & Expiry Date │         │ • PO Lifecycle      │
│ • Sales          │             │ • Primary Suppliers │         │ • 6 Business Reports│
│ • Auditor        │             │ • Unit & Categories │         │ • CSV / PDF Export  │
└──────────────────┘             └─────────────────────┘         └─────────────────────┘`}
                  </pre>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-neutral-950 font-medium tracking-tight pt-4">
                  Core Solution Capabilities:
                </h3>
                <ul className="space-y-4 sm:space-y-5 pl-6 sm:pl-8 list-disc">
                  <li>
                    <strong className="text-neutral-950 font-semibold">Transaction-Driven Stock Ledger:</strong> All stock modifications are recorded as discrete, immutable transactions (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">PURCHASE</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">SOLD</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">CUSTOMER_RETURN</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">DAMAGED</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">EXPIRED</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">ADJUSTMENT_INCREASE</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">ADJUSTMENT_DECREASE</code>) linked to operators, items, and batches.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Batch &amp; Expiry Management:</strong> Granular tracking of distinct stock lots with unique batch numbers, arrival timestamps, unit purchase costs, selling prices, and expiration dates.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Many-to-Many Supplier-Item Sourcing:</strong> Flexible supplier catalog linking each item to multiple suppliers with negotiated purchase prices, supplier-specific SKUs, and designated primary supplier status.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Complete Purchase Order Lifecycle:</strong> Controlled state machine governing procurement (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Draft</code> → <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Submitted</code> → <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Approved</code> → <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Ordered</code> → <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Received</code> → <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Completed</code> / <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Cancelled</code>) with itemized warehouse receiving workflows.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Automated Health &amp; Replenishment Monitoring:</strong> Real-time evaluation of stock levels against dynamic reorder thresholds, generating actionable alerts (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">CRITICAL</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">LOW_STOCK</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">HEALTHY</code>) and calculating replenishment capital requirements.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Analytical Reporting Engine:</strong> Chart-free, high-density enterprise ledger reports covering Overall Summary, Low Stock Replenishment, Category Margins, Transaction Audits, Stock Velocity (ABC Turnover Analysis), and Supplier Performance Scorecards.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 6 */}
            <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                6. Project Objectives
              </h2>
              <div className="font-sans text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal">
                <ol className="space-y-4 sm:space-y-5 pl-6 sm:pl-8 list-decimal">
                  <li>
                    <strong className="text-neutral-950 font-semibold">Ensure Mathematical Inventory Integrity:</strong> Prevent negative inventory states and guarantee that all stock changes correspond to verified operational events.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Streamline Procurement Governance:</strong> Enforce segregation of duties between PO creation (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Inventory Manager</code>) and PO approval/cancellation (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">Admin</code>).
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Minimize Holding &amp; Stockout Costs:</strong> Provide automated stock alerts and actionable replenishment calculations.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Deliver Complete Operational Traceability:</strong> Record operator username, timestamp, and audit notes on all transactions, purchase receipts, and entity modifications.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Optimize Sourcing Costs:</strong> Enable dynamic supplier rate comparison and enforce preferred supplier rules during replenishment.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Provide Immediate Decision-Ready Intelligence:</strong> Generate instant PDF and CSV reports for executive, accounting, and warehouse management needs.
                  </li>
                </ol>
              </div>
            </section>

            {/* Section 7 */}
            <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                7. System Scope
              </h2>
              <div className="font-sans text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal space-y-8 sm:space-y-10">
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-neutral-950 font-medium tracking-tight mb-4">
                    7.1 In-Scope Functionality
                  </h3>
                  <ul className="space-y-3 sm:space-y-4 pl-6 sm:pl-8 list-disc">
                    <li><strong className="text-neutral-950 font-semibold">Authentication &amp; Security:</strong> Secure JWT dual-token architecture (Access Token + HttpOnly Refresh Token), password recovery tokens, and role-based access control (RBAC).</li>
                    <li><strong className="text-neutral-950 font-semibold">User Management:</strong> Full CRUD management of system users, role assignment (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">ADMIN</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">INVENTORY_MANAGER</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">SALES</code>, <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">AUDITOR</code>), profile management, and account status toggling.</li>
                    <li><strong className="text-neutral-950 font-semibold">Master Data Management:</strong> Comprehensive management of item catalogs, custom measurement units (symbol, precision, measurement type), and hierarchical categories.</li>
                    <li><strong className="text-neutral-950 font-semibold">Supplier &amp; Sourcing Management:</strong> Supplier directory, contact information, status, and many-to-many item sourcing relationships with agreed prices.</li>
                    <li><strong className="text-neutral-950 font-semibold">Purchase Order Engine:</strong> Multi-item purchase order generation, status transitions, supplier linking, and warehouse receiving.</li>
                    <li><strong className="text-neutral-950 font-semibold">Stock Batch &amp; Inventory Ledger:</strong> Multi-type inventory transactions, lot number allocation, stock adjustments with audit justifications, and sales deductions.</li>
                    <li><strong className="text-neutral-950 font-semibold">Stock Alert Engine:</strong> Automated alert generation, Mean Time to Resolve (MTTR) calculation, restock cost projections, and status resolution.</li>
                    <li><strong className="text-neutral-950 font-semibold">Reporting Engine:</strong> 6 industry-standard reports with date range filtering, persistent report history in database, and direct PDF/CSV exports.</li>
                    <li><strong className="text-neutral-950 font-semibold">Audit Logging:</strong> System-wide recording of critical actions with client IP, endpoint, and user attribution.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-neutral-950 font-medium tracking-tight mb-4">
                    7.2 Out-of-Scope (Current Release)
                  </h3>
                  <ul className="space-y-3 sm:space-y-4 pl-6 sm:pl-8 list-disc">
                    <li>Direct hardware integration with physical POS thermal receipt printers and barcode laser scanners (supported via standard manual input and web UI).</li>
                    <li>Real-time payment gateway processing for retail card transactions (in-scope handles inventory depletion and invoice records).</li>
                    <li>Automated multi-currency exchange rate conversion (system standardizes on configured base fiat currency).</li>
                    <li>Multi-warehouse cross-docking and inter-facility transit routing.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 8 */}
            <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                8. Target Users &amp; Stakeholders
              </h2>
              <div className="overflow-x-auto my-6 sm:my-8 border-t border-b border-neutral-300">
                <table className="w-full text-left font-sans">
                  <thead>
                    <tr className="border-b border-neutral-300">
                      <th className="py-4 px-3 sm:px-5 text-sm sm:text-base font-bold text-neutral-950 uppercase tracking-wider">
                        Stakeholder Role
                      </th>
                      <th className="py-4 px-3 sm:px-5 text-sm sm:text-base font-bold text-neutral-950 uppercase tracking-wider">
                        Responsibilities in StockSphere
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    <tr>
                      <td className="py-4 px-3 sm:px-5 text-base sm:text-xl font-semibold text-neutral-950 align-top">
                        System Administrator (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">ADMIN</code>)
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Full system control; user management; role provisioning; final approval/cancellation of Purchase Orders; system configuration; master data deletion.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-3 sm:px-5 text-base sm:text-xl font-semibold text-neutral-950 align-top">
                        Inventory Manager (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">INVENTORY_MANAGER</code>)
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Item catalog management; supplier relationship configuration; draft and submission of Purchase Orders; warehouse goods receipt and batch creation; stock reconciliation.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-3 sm:px-5 text-base sm:text-xl font-semibold text-neutral-950 align-top">
                        Sales Representative (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">SALES</code>)
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Recording customer sales transactions (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">SOLD</code>); processing customer returns (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">CUSTOMER_RETURN</code>); viewing available stock and retail pricing.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-3 sm:px-5 text-base sm:text-xl font-semibold text-neutral-950 align-top">
                        Auditor (<code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">AUDITOR</code>)
                      </td>
                      <td className="py-4 px-3 sm:px-5 text-[15px] sm:text-lg text-neutral-700 align-top">
                        Read-only compliance inspection; transaction ledger verification; audit log analysis; generation and export of financial and stock movement reports.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 9 */}
            <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                9. Business &amp; Operational Benefits
              </h2>
              <div className="font-sans text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal">
                <ul className="space-y-4 sm:space-y-5 pl-6 sm:pl-8 list-disc">
                  <li>
                    <strong className="text-neutral-950 font-semibold">99.9% Stock Accuracy:</strong> Elimination of unrecorded stock discrepancies through mandatory transaction attribution and lot assignment.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">30% Reduction in Procurement Overhead:</strong> Structured PO lifecycle eliminates manual paper trails and streamlines goods receiving.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Prevention of Spoilage &amp; Expiry Losses:</strong> Expiration date tracking enables First-Expired, First-Out (FEFO) warehouse rotation.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Optimized Supplier Spending:</strong> Immediate visibility into negotiated supplier prices prevents overpaying during replenishment.
                  </li>
                  <li>
                    <strong className="text-neutral-950 font-semibold">Audit Readiness:</strong> Comprehensive historical transaction records and immutable audit logs ensure instant compliance verification.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 10 */}
            <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                10. Assumptions and Technical Constraints
              </h2>
              <div className="font-sans text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal space-y-8 sm:space-y-10">
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-neutral-950 font-medium tracking-tight mb-4">
                    10.1 Operational Assumptions
                  </h3>
                  <ol className="space-y-3 sm:space-y-4 pl-6 sm:pl-8 list-decimal">
                    <li>Authorized users access the application via modern standards-compliant web browsers (Chrome, Firefox, Safari, Edge).</li>
                    <li>Business operations operate in a localized single-currency environment with standardized metric/custom unit definitions.</li>
                    <li>Phone numbers for users and suppliers adhere to standard 10-digit formats (configured by default for Sri Lankan telecommunications format <code className="font-mono text-sm bg-neutral-200/60 px-1 py-0.5 rounded">0XXXXXXXXX</code>).</li>
                  </ol>
                </div>

                <div>
                  <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-neutral-950 font-medium tracking-tight mb-4">
                    10.2 Technical Constraints
                  </h3>
                  <ol className="space-y-3 sm:space-y-4 pl-6 sm:pl-8 list-decimal">
                    <li>
                      <strong className="text-neutral-950 font-semibold">Asynchronous Architecture:</strong> Backend requires Python 3.11+ with ASGI asynchronous execution (FastAPI, Uvicorn, SQLAlchemy AsyncIO).
                    </li>
                    <li>
                      <strong className="text-neutral-950 font-semibold">Database Engine:</strong> Database must support ACID transactions and relational foreign key constraints (PostgreSQL in production; SQLite/aiosqlite for lightweight local deployment).
                    </li>
                    <li>
                      <strong className="text-neutral-950 font-semibold">Stateless Authentication:</strong> API servers remain stateless through cryptographically signed JWT access tokens with server-verified refresh tokens.
                    </li>
                  </ol>
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* Fallback renderer for other projects matching the exact same editorial layout */
          <div className="w-full">
            <section className="mb-14 sm:mb-20">
              <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                System Overview
              </h2>
              <div className="font-sans text-[18px] min-[400px]:text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl text-neutral-700 leading-relaxed font-normal space-y-6 sm:space-y-8">
                <p>{project.summary}</p>
              </div>
            </section>

            {/* Metrics */}
            {project.stats && (
              <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
                <h2 className="font-heading text-2xl min-[400px]:text-[28px] sm:text-3xl md:text-4xl lg:text-5xl text-neutral-950 font-medium tracking-tight mb-6 sm:mb-8">
                  Performance &amp; Scale Metrics
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 my-6">
                  {Object.entries(project.stats).map(([k, s]) => (
                    <div
                      key={k}
                      className="p-6 sm:p-8 rounded-2xl bg-[#f0ede6] border border-neutral-300/80 flex flex-col justify-between"
                    >
                      <span className="text-sm sm:text-base font-sans text-neutral-600 font-medium">
                        {s.label}
                      </span>
                      <span className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium text-neutral-950 mt-3">
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Action Button: View Repository / Website */}
        {project.buttonUrl && (
          <div className="mt-6 sm:mt-10 mb-14 sm:mb-20">
            <a
              href={project.buttonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white text-base sm:text-lg font-sans font-medium transition-all shadow-md hover:shadow-xl cursor-pointer active:scale-95"
            >
              <span>{project.buttonType === "website" ? "Visit Website" : "View Repository"}</span>
              <ArrowUpRight className="w-5 h-5 stroke-[2]" />
            </a>
          </div>
        )}

        {/* Contact Line */}
        <div className="w-full mb-12 sm:mb-16">
          <ContactLine />
        </div>

        {/* 30vh White Dead Space before footer */}
        <div className="h-[20vh] sm:h-[30vh] w-full" aria-hidden="true" />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}
