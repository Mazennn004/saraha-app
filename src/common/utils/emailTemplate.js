export function generateEmailTemplate(bodyText) {
  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Email</title>
      <style>
        body {
          margin: 0;
          padding: 0;
          background-color: #f4f4f7;
          font-family: Arial, sans-serif;
        }
        .container {
          max-width: 600px;
          margin: 40px auto;
          background: #ffffff;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }
        .header {
          background: linear-gradient(135deg, #4f46e5, #3b82f6);
          color: white;
          padding: 20px;
          text-align: center;
          font-size: 20px;
          font-weight: bold;
        }
        .content {
          padding: 25px;
          color: #333;
          line-height: 1.6;
          font-size: 15px;
          text-align:center
        }
        .footer {
          padding: 15px;
          text-align: center;
          font-size: 12px;
          color: #888;
          background: #f9fafb;
        }
        .button {
          display: inline-block;
          margin-top: 20px;
          padding: 10px 20px;
          background: #4f46e5;
          color: #fff !important;
          text-decoration: none;
          border-radius: 5px;
          font-size: 14px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          Your Notification
        </div>
        <div  class="content">
          ${bodyText}
          <br/>
        </div>
        <div class="footer">
          © ${new Date().getFullYear()} Saraha App All rights reserved.
        </div>
      </div>
    </body>
  </html>
  `;
}