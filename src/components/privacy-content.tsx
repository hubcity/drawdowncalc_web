import React from 'react';

export function PrivacyContent() {
  return (
    <div className="text-left">
      <p className="mb-3">
        DrawdownCalc uses the information from your form to calculate your drawdown plan. That's it. Nothing else.
      </p>
      <p className="mb-3">
        DrawdownCalc does not record or log any of the information from your form.
      </p>
      <p className="mb-3">
        DrawdownCalc does not store any of the information from your form in a database.
      </p>
      <p className="mb-3">
        The next time you visit DrawdownCalc you will need to fill out the form again.
      </p>
      <p className="mb-3">
        If DrawdownCalc encounters an error when trying to calculate your drawdown plan you will be given the option to send the data from your form to DrawdownCalc so that the error can be investigated.
      </p>
    </div>
  );
}