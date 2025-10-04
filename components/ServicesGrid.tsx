"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ServicesGrid() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const services = [
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      title: "Turn missed calls into booked appointments",
      quickWin:
        "AI-assisted call flows for routine requests, with clear escalation to your team",
      timeline: "20-35 days",
      before:
        "Calls after hours or during busy times go to voicemail; follow-ups slip.",
      after:
        "AI answers, qualifies, and books—your team gets calendar updates and warm handoffs.",
      staysHuman:
        "Pricing discussions, complex questions, relationship building.",
      details: [
        {
          label: "We set up",
          text: "Call routing to your calendar, conversation scripts, clear escalation rules",
        },
        {
          label: "You provide",
          text: "Scheduling access, sample call scenarios, approval on flow",
        },
        {
          label: "How we check",
          text: "Weekly booking logs, call recording reviews, accuracy tracking",
        },
      ],
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
      title: "Email piles → invoice drafts you approve",
      quickWin:
        "Parse emails and attachments to create accurate invoices in your accounting stack",
      timeline: "25-40 days",
      before:
        "Vendor invoices arrive in different formats; someone manually keys every line.",
      after:
        "System reads emails, extracts details, creates drafts in your accounting software.",
      staysHuman:
        "Approving new vendors, catching unusual charges, final submission.",
      details: [
        {
          label: "We set up",
          text: "Email parsing, template matching for common vendors, accounting connection",
        },
        {
          label: "You provide",
          text: "Vendor list, approval thresholds, platform access",
        },
        {
          label: "How we check",
          text: "Weekly accuracy reports, exception reviews, time comparisons",
        },
      ],
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Intake forms that tag & route themselves",
      quickWin:
        "Convert documents into structured data with human review where judgment matters",
      timeline: "20-30 days",
      before:
        "Forms pile up; someone reads, sorts, and assigns each one manually.",
      after:
        "System scans forms, extracts key details, routes by priority with context.",
      staysHuman: "Edge cases, sensitive situations, final assignment checks.",
      details: [
        {
          label: "We set up",
          text: "Document reading, extraction rules, routing logic with confidence scores",
        },
        {
          label: "You provide",
          text: "Sample forms, routing criteria, review queue access",
        },
        {
          label: "How we check",
          text: "Accuracy dashboards, weekly false-positive reviews, speed tracking",
        },
      ],
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      ),
      title: '"Ask your documents" search with sources',
      quickWin:
        "Secure, fast search across docs with access controls and relevance tuning",
      timeline: "30-45 days",
      before:
        "Team digs through folders and email hoping to find the right answer.",
      after:
        "Type a question, get exact passages with source links—respects permissions.",
      staysHuman:
        "Updating documents, curating searchable content, access decisions.",
      details: [
        {
          label: "We set up",
          text: "Document indexing, relevance tuning, permission mirroring",
        },
        {
          label: "You provide",
          text: "Document locations, access rules, feedback on quality",
        },
        {
          label: "How we check",
          text: "Success metrics, query logs, user feedback",
        },
      ],
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Appointment reminders that reduce no-shows",
      quickWin:
        "Automated reminders via text/email with one-click confirm or reschedule",
      timeline: "15-25 days",
      before:
        "Staff manually calls or texts; people still forget or don't confirm.",
      after:
        "Automated reminders via text/email with one-click confirm or reschedule.",
      staysHuman:
        "Special requests, complex rescheduling, relationship check-ins.",
      details: [
        {
          label: "We set up",
          text: "Reminder templates, timing rules, confirm/cancel flow linked to calendar",
        },
        {
          label: "You provide",
          text: "Calendar access, timing preferences, message tone",
        },
        {
          label: "How we check",
          text: "No-show tracking, confirmation rates, customer feedback",
        },
      ],
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
      title: "Daily dashboard with simple what-ifs",
      quickWin: "One-page view with trends and scenario testing",
      timeline: "35-50 days",
      before:
        "Key numbers scattered in spreadsheets; scenarios mean manual work.",
      after:
        "One-page view of what matters; adjust assumptions and see impact instantly.",
      staysHuman: "Strategic priorities, interpreting trade-offs, decisions.",
      details: [
        {
          label: "We set up",
          text: "Data connections, metric calculations, scenario controls",
        },
        {
          label: "You provide",
          text: "Which numbers matter, historical data, expert validation",
        },
        {
          label: "How we check",
          text: "Accuracy vs. actuals, weekly updates, drift monitoring",
        },
      ],
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Quick wins to get started
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            These work well as first projects. Your situation might call for
            something different—that's fine.
          </p>

          {/* Note about complex systems */}
          <div className="inline-block bg-blue-50 border border-blue-100 rounded-xl px-6 py-3 mb-8">
            <p className="text-sm text-gray-700">
              <span className="font-semibold text-gray-900">
                Beyond quick wins:
              </span>{" "}
              We also build more complex systems and modeling—but we recommend
              starting here.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon + Timeline Badge */}
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg text-blue-600 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {service.timeline}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
                {service.title}
              </h3>

              {/* Quick Win */}
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                {service.quickWin}
              </p>

              {/* Expand/Collapse Button */}
              <button
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1 group/btn"
              >
                {expandedIndex === index ? "Hide details" : "How it works"}
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${expandedIndex === index ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Expandable Details */}
              {expandedIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 pt-4 border-t border-gray-100 space-y-4"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">
                      Before:
                    </p>
                    <p className="text-sm text-gray-700">{service.before}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">
                      After:
                    </p>
                    <p className="text-sm text-gray-700">{service.after}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">
                      What stays human:
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      {service.staysHuman}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2">
                    {service.details.map((detail, idx) => (
                      <div key={idx} className="text-sm">
                        <span className="font-medium text-gray-900">
                          {detail.label}:
                        </span>
                        <span className="text-gray-600 ml-1">
                          {detail.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-gray-600 mb-4">
            Not sure which fits? That's normal.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300">
            Book a call and we'll figure it out together
          </button>
        </motion.div>
      </div>
    </section>
  );
}
