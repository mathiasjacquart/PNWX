export default function Payment() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-8 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-[var(--color-dark)] text-center">
          Payment Methods
        </h1>

        <div className="space-y-6">
          {/* Accepted Payment Methods */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-6">
              Accepted Payment Methods
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-[var(--color-primary)] rounded-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--color-dark)]">
                    Credit Cards
                  </h3>
                </div>
                <p className="text-gray-600">
                  We accept all major credit cards: Visa, Mastercard, American
                  Express, and Discover.
                </p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-[var(--color-secondary)] rounded-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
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
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--color-dark)]">
                    Purchase Orders
                  </h3>
                </div>
                <p className="text-gray-600">
                  Purchase orders accepted upon credit approval. Minimum $500
                  opening order for new charge accounts.
                </p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-[var(--color-accent)] rounded-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--color-dark)]">
                    Wire Transfer
                  </h3>
                </div>
                <p className="text-gray-600">
                  Bank wire transfers available for large orders. Contact us for
                  banking details.
                </p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-[var(--color-success)] rounded-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--color-dark)]">
                    Check Payment
                  </h3>
                </div>
                <p className="text-gray-600">
                  Personal or business checks accepted. Please allow additional
                  processing time.
                </p>
              </div>
            </div>
          </div>

          {/* Payment Security */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-6">
              Payment Security
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-[var(--color-success)] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-dark)] mb-1">
                    Secure Transactions
                  </h3>
                  <p className="text-gray-600">
                    All online payments are processed through secure, encrypted
                    payment gateways. We never store your full credit card
                    information.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-[var(--color-success)] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-dark)] mb-1">
                    PCI Compliance
                  </h3>
                  <p className="text-gray-600">
                    Our payment processing meets PCI DSS standards to ensure
                    your payment information is always protected.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Minimum */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-6">
              Order Minimums
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-700">New Charge Accounts</span>
                <span className="font-semibold text-[var(--color-dark)]">
                  Minimum $500 opening order
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">Cash, Credit Card, etc.</span>
                <span className="font-semibold text-[var(--color-dark)]">
                  Minimum $30 product order
                </span>
              </div>
            </div>
          </div>

          {/* Payment Terms */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-6">
              Payment Terms
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                Payment is due according to the terms specified on your invoice.
                For purchase orders, standard terms are Net 30 days, subject to
                credit approval.
              </p>
              <div className="bg-[var(--color-light)] p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Need assistance?</strong> Contact our billing
                  department at{" "}
                  <a
                    href="tel:5036673000"
                    className="text-[var(--color-primary)] hover:underline"
                  >
                    1-503-667-3000
                  </a>{" "}
                  or email{" "}
                  <a
                    href="mailto:SalesD@pnwx.com"
                    className="text-[var(--color-primary)] hover:underline"
                  >
                    SalesD@pnwx.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
