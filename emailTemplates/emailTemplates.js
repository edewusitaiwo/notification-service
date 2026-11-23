export const welcomeTemplate = (name) => {
  return `

  <div
    style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 30px"
           >
        <h2 style="color: #2563eb">Welcome to E-Commerce</h2>

        <p>Hello <strong>${name}</strong>,</p>

        <p>Welcome, we are happy to have you here.</p>

        <p>
            Your account has been created successfully and you can now browse products,
            place orders, track deliveries, and manage your account
        </p>

        <p>Thank you for choosing us.</p>

        <hr />

        <small> E-Commerce Platform Team </small>
  </div>
    `;
};

export const forgotPasswordTemplate = (name, resetURL) => {
  return `
<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px">
    <h2>Password Reset Request</h2>

    <p>Hello <strong>${name}</strong>,</p>

    <p>We received a request to reset your password.</p>

    <p>
        Click the button below to create a new password.
    </p>

    <a
        href="${resetURL}"
        style="
            display:inline-block;
            padding:12px 20px;
            background:#2563eb;
            color:white;
            text-decoration:none;
            border-radius:6px;
        "
    >
        Reset Password 
    </a>

    <p style="margin-top:25px">
        This link expires in <strong>10 minutes</strong>.
    </p>

    <p>
        If you didn't request this, you can safely ignore this email.
    </p>

    <hr>

    <small>Taiwo Market Platform Team</small>
</div>
`;
};

export const passwordResetTemplate = (name) => {
  return `
<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px">

    <h2>Password Changed Successfully</h2>

    <p>Hello <strong>${name}</strong>,</p>

    <p>Your password has been changed successfully.</p>

    <p>
        If you made this change, no further action is required.
    </p>

    <p>
        If you did not change your password, please contact support immediately and secure your account.
    </p>

    <hr>

    <small>Taiwo Market Platform Team</small>

</div>
`;
};

export const paymentSuccessfulTemplate = (name, amount, transactionId) => {
  const currentDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  return `
<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px">

    <h2 style="color:#16a34a">
        Payment Successful
    </h2>

    <p>Hello <strong>${name}</strong>,</p>

    <p>
        We have successfully received your payment.
    </p>

    <table style="margin:20px 0">
        <tr>
            <td><strong>Amount:</strong></td>
            <td>${amount}</td>
        </tr>

        <tr>
            <td><strong>Transaction ID:</strong></td>
            <td>${transactionId}</td>
        </tr>

        <tr>
            <td><strong>Date:</strong></td>
            <td>${currentDate}</td>
        </tr>
    </table>

    <p>
        Your order will be confirmed soon.
    </p>

    <p>
        Thank you for shopping with us.
    </p>

    <hr>

    <small>Taiwo Market Platform Team</small>

</div>
`;
};
