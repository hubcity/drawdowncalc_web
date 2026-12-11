import React from 'react';

export function ContactUsContent() {
  return (
    <div className="text-left">
      <p className="mb-3">
              DrawdownCalc was inspired by James Welch’s i-ORP (<a target="_blank" rel="noopener noreferrer" href="https://web.archive.org/web/20240221104111/http://i-orp.com/Plans/index.html">a snapshot of i-ORP</a> from the <a target="_blank" rel="noopener noreferrer" href="https://web.archive.org/">Wayback Machine</a>). DrawdownCalc started as a fork of <a target="_blank" rel="noopener noreferrer" href="https://github.com/wscott/fplan">Wayne Scott’s fplan</a>.
      </p>

      <h2 className="text-xl font-semibold mb-3">Version</h2>
      <div className="mb-3 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-4 py-2 border border-gray-300 dark:border-gray-600">
                Date
              </th>
              <th scope="col" className="px-4 py-2 border border-gray-300 dark:border-gray-600">
                Release Notes
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 align-top"><strong>10 June 2025</strong></td>
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600">Initial Version<br/>Everything is new!</td>
            </tr>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 align-top"><strong>15 June 2025</strong></td>
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600">Added standard deduction extra for ages 65+</td>
            </tr>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 align-top"><strong>26 November 2025</strong></td>
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600">Updated tax brackets for 2026, updated ACA subsidy percentages</td>
            </tr>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 align-top"><strong>24 August 2026</strong></td>
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600">Implemented Medicare & IRMAA calculations</td>
            </tr>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 align-top"><strong>10 December 2026</strong></td>
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600">Updated tax brackets, IRMAA brackets, and ACA subsidy percentages for 2027; added OBBBA temporary senior bonus deduction (2025–2028) with MAGI phase-out</td>
            </tr>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 align-top"><strong>11 December 2026</strong></td>
              <td className="px-4 py-2 border border-gray-300 dark:border-gray-600">Added option to submit form data for investigation when a calculation error occurs or no feasible plan is found</td>
            </tr>
            {/* You can add more rows here for future versions */}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-semibold mb-3">Contact</h2>
      <p className="mb-3">
              Email me at <a target="_blank" rel="noopener noreferrer" href="mailto:hubcity@drawdowncalc.com">hubcity@drawdowncalc.com</a>
      </p>

      <h2 className="text-xl font-semibold mb-3">Bug Reports</h2>
      <p className="mb-3">
        If you have found a general issue, send me an email or submit an issue to the corresponding project on GitHub:
      </p>
      <ul className="list-disc list-inside mb-3 space-y-1">
              <li><a target="_blank" rel="noopener noreferrer" href="https://github.com/hubcity/drawdowncalc/issues">DrawdownCalc</a> which deals with the math problem</li>
              <li><a target="_blank" rel="noopener noreferrer" href="https://github.com/hubcity/drawdowncalc_web/issues">DrawdownCalc_web</a> which draws the web pages</li>
      </ul>
      <p className="mb-3">
        If you have found a bug it would be very helpful if you could email me the form data that you were using when you found the bug.
      </p>

      <h2 className="text-xl font-semibold mb-3">Rambling Thoughts</h2>
      <p className="mb-3">
        Excuse me while I ramble on a bit with some thoughts on retirement withdrawals. I don’t imagine any of this is new. In fact, I suspect that much of it is obvious to a lot of people. But some of it is <i>so obvious</i> that I feel like it needs to be written down.
      </p>

      <h3 className="text-base font-semibold mb-2">Roth Conversions</h3>
      <p className="mb-3">
        <b>“A prepayment of taxes”</b> is, by far, the best way to think about Roth conversions. With the Roth conversion the federal government has given us a choice of when to pay taxes on retirement savings that have not yet been taxed. We can do a Roth conversion and pay taxes at the time of the conversion, or we can wait until we withdraw the money and pay taxes then. Naturally we should want to pay taxes when we are in lower tax brackets. The question of when to do a conversion is all about deciding when we will be in those lower brackets.
      </p>
      <p className="mb-3">
        <b>“Tax-free growth”</b> is the most misleading phrase used in regards to Roth conversions. That’s because tax-free growth <b>in isolation</b> is not a financial benefit.  I would argue that what matters is how much money you have left to spend.  To get the best outcome you want to minimize the percentage of money that goes to the government, not the flat dollar amount.
      </p>
      <p className="mb-3">
        The only reason a Roth conversion makes sense is if you will be paying a lower percentage of taxes on the conversion than you would have paid if you waited until you withdrew the money.
      </p>

      <h3 className="text-base font-semibold mb-2">Conventional Wisdom</h3>
      <p className="mb-3">
        In general the math of DrawdownCalc seems to match conventional wisdom. That’s good - I certainly hope that the conventional wisdom and the math match!
      </p>
      <p className="mb-3">
        The one area where the conventional wisdom and DrawdownCalc don’t quite match is that DrawdownCalc is willing to spend from the Roth account early instead of waiting until late in retirement. I believe that’s because DrawdownCalc, by assuming a constant rate of return on your investments, always knows exactly what tax bracket you are going to be in in the future. When you find yourself in the highest tax bracket you will ever see in retirement then you can spend from your Roth account without worry (your conversions have already had their maximum effect when you spend them during your highest tax bracket years). I imagine the reason the conventional wisdom tells you to refrain from spending from your Roth account is the worry that your investments will exceed your expectations and you will end up in a higher tax bracket.
      </p>

      <p className="mb-3">
        Ok, that’s it. I hope you find DrawdownCalc useful!
      </p>
    </div>
  );
}
