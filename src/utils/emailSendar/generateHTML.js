export const template = (otp, name, subject) => `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      margin: 0;
      padding: 0;
      background: linear-gradient(135deg, #0f172a, #1e293b);
    }

    .email-container {
      max-width: 600px;
      margin: 40px auto;
      background-color: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }

    .email-header {
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: #ffffff;
      text-align: center;
      padding: 30px 20px;
    }

    .email-header h1 {
      margin: 0;
      font-size: 26px;
      letter-spacing: 1px;
    }

    .email-body {
      padding: 30px 25px;
      color: #334155;
      line-height: 1.7;
      text-align: center;
    }

    .email-body h2 {
      margin-top: 0;
      color: #1e293b;
    }

    .otp-box {
      display: inline-block;
      background: #f1f5f9;
      color: #6366f1;
      font-size: 28px;
      font-weight: bold;
      letter-spacing: 6px;
      padding: 15px 25px;
      border-radius: 10px;
      margin: 25px 0;
      box-shadow: inset 0 0 10px rgba(0,0,0,0.05);
    }

    .email-footer {
      text-align: center;
      padding: 20px;
      background-color: #f8fafc;
      font-size: 13px;
      color: #64748b;
    }

    .email-footer a {
      color: #6366f1;
      text-decoration: none;
      margin: 0 5px;
    }

    .email-footer a:hover {
      text-decoration: underline;
    }
  </style>
</head>

<body>
  <div class="email-container">

    <div class="email-header">
      <h1>${subject}</h1>
    </div>

    <div class="email-body">
      <h2>Hello ${name}, 👋</h2>

      <p>
        Welcome! Use the verification code below to complete your process.
      </p>

      <div class="otp-box">${otp}</div>

      <p>
        This code is valid for a limited time. Do not share it with anyone.
      </p>

      <p>
        If you didn’t request this, you can safely ignore this email.
      </p>

      <p><strong>— Tefa Team 💜</strong></p>
    </div>

    <div class="email-footer">
      <p>&copy; 2026 E-commers. All rights reserved.</p>
      <p>
        <a href="[SupportLink]">Support</a> |
        <a href="[UnsubscribeLink]">Unsubscribe</a>
      </p>
    </div>

  </div>
</body>
</html>`;