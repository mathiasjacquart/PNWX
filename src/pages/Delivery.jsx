export default function Delivery() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-8 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-[var(--color-dark)] text-center">
          Shipping & Delivery
        </h1>

        <div className="space-y-6">
          {/* Express Delivery Section */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="flex items-start space-x-4 mb-4">
              <div className="w-12 h-12 bg-[var(--color-accent)] rounded-lg flex items-center justify-center flex-shrink-0">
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
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-2">
                  Express Delivery
                </h2>
                <p className="text-gray-600 mb-4">
                  Some products are available with express delivery in 24-48 hours.
                  Check availability when placing your order.
                </p>
                <div className="bg-[var(--color-light)] p-4 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <strong>Example:</strong> Infab Lightning Fast aprons are shipped
                    within 24 hours of receiving your order.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Options Section */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-6">
              Shipping Options
            </h2>
            <div className="space-y-4">
              <div className="border-l-4 border-[var(--color-primary)] pl-4">
                <h3 className="font-semibold text-[var(--color-dark)] mb-1">
                  Standard Shipping
                </h3>
                <p className="text-gray-600">
                  Processing time: 2-5 business days<br />
                  Delivery time: 5-10 business days depending on your location
                </p>
              </div>

              <div className="border-l-4 border-[var(--color-secondary)] pl-4">
                <h3 className="font-semibold text-[var(--color-dark)] mb-1">
                  Express Shipping
                </h3>
                <p className="text-gray-600">
                  Processing time: 24 hours<br />
                  Delivery time: 2-3 business days
                </p>
              </div>

              <div className="border-l-4 border-[var(--color-accent)] pl-4">
                <h3 className="font-semibold text-[var(--color-dark)] mb-1">
                  Store Pickup
                </h3>
                <p className="text-gray-600">
                  Available by appointment only<br />
                  Contact us to arrange your pickup
                </p>
              </div>
            </div>
          </div>

          {/* Shipping Fees Section */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-6">
              Shipping Fees
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-700">Orders over $500</span>
                <span className="font-semibold text-[var(--color-success)]">
                  Free shipping
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-700">Orders between $100 and $500</span>
                <span className="font-semibold text-[var(--color-dark)]">$25</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-700">Orders under $100</span>
                <span className="font-semibold text-[var(--color-dark)]">$50</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">Express Shipping</span>
                <span className="font-semibold text-[var(--color-dark)]">
                  Additional fees based on destination
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Zones Section */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-6">
              Delivery Zones
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[var(--color-light)] p-4 rounded-lg">
                <h3 className="font-semibold text-[var(--color-dark)] mb-2">
                  United States
                </h3>
                <p className="text-sm text-gray-600">
                  Delivery available throughout the continental United States
                </p>
              </div>
              <div className="bg-[var(--color-light)] p-4 rounded-lg">
                <h3 className="font-semibold text-[var(--color-dark)] mb-2">
                  International
                </h3>
                <p className="text-sm text-gray-600">
                  Contact us for international shipping rates
                </p>
              </div>
            </div>
          </div>

          {/* Order Tracking Section */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-6">
              Track Your Order
            </h2>
            <p className="text-gray-600 mb-4">
              Once your order has been shipped, you will receive a confirmation email with a
              tracking number. You can track your package in real time.
            </p>
            <div className="bg-[var(--color-light)] p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Need help?</strong> Contact our customer service at{' '}
                <a
                  href="tel:5036673000"
                  className="text-[var(--color-primary)] hover:underline"
                >
                  1-503-667-3000
                </a>{' '}
                or by email at{' '}
                <a
                  href="mailto:SalesD@pnwx.com"
                  className="text-[var(--color-primary)] hover:underline"
                >
                  SalesD@pnwx.com
                </a>
              </p>
            </div>
          </div>

          {/* Returns Section */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-6">
              Return Policy
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                Returns are accepted within 30 days of receiving your order, provided that
                products are in their original condition and unused.
              </p>
              <div className="bg-[var(--color-light)] p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Important note:</strong> Some customized or made-to-order products
                  cannot be returned. Please check specific conditions when placing your order.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
