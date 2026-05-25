export const verificationEmail = (name, link) => ({
  subject: 'Verify your Pizza Delivery account',
  html: `
    <div style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif;background:#1a1a2e;color:#fff;padding:40px;border-radius:16px;">
      <h1 style="color:#e94560;text-align:center;">Pizza Delivery 🍕</h1>
      <h2 style="text-align:center;">Welcome, ${name}!</h2>
      <p style="text-align:center;color:#aaa;">Click the button below to verify your email address.</p>
      <div style="text-align:center;margin:30px 0;">
        <a href="${link}" style="background:#e94560;color:#fff;padding:14px 36px;border-radius:8px;text-decoration:none;font-size:16px;font-weight:bold;">Verify Email</a>
      </div>
      <p style="text-align:center;color:#aaa;font-size:12px;">This link expires in 1 hour.</p>
    </div>
  `,
});

export const forgotPasswordEmail = (name, link) => ({
  subject: 'Reset your Pizza Delivery password',
  html: `
    <div style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif;background:#1a1a2e;color:#fff;padding:40px;border-radius:16px;">
      <h1 style="color:#e94560;text-align:center;">Pizza Delivery 🍕</h1>
      <h2 style="text-align:center;">Password Reset</h2>
      <p style="text-align:center;color:#aaa;">Hi ${name}, click the button below to reset your password.</p>
      <div style="text-align:center;margin:30px 0;">
        <a href="${link}" style="background:#e94560;color:#fff;padding:14px 36px;border-radius:8px;text-decoration:none;font-size:16px;font-weight:bold;">Reset Password</a>
      </div>
      <p style="text-align:center;color:#aaa;font-size:12px;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>
    </div>
  `,
});

export const lowStockEmail = (items) => ({
  subject: '⚠️ Low Stock Alert - Pizza Delivery',
  html: `
    <div style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif;background:#1a1a2e;color:#fff;padding:40px;border-radius:16px;">
      <h1 style="color:#e94560;text-align:center;">Pizza Delivery 🍕</h1>
      <h2 style="color:#ffd700;text-align:center;">⚠️ Low Stock Alert</h2>
      <p style="text-align:center;color:#aaa;">The following items are running low on stock:</p>
      <table style="width:100%;border-collapse:collapse;margin:20px 0;">
        <tr style="background:#e94560;">
          <th style="padding:10px;text-align:left;">Item</th>
          <th style="padding:10px;text-align:left;">Category</th>
          <th style="padding:10px;text-align:left;">Quantity</th>
          <th style="padding:10px;text-align:left;">Threshold</th>
        </tr>
        ${items.map(item => `
          <tr style="border-bottom:1px solid #333;">
            <td style="padding:10px;">${item.itemName}</td>
            <td style="padding:10px;">${item.category}</td>
            <td style="padding:10px;color:#ff6b6b;">${item.quantity}</td>
            <td style="padding:10px;">${item.threshold}</td>
          </tr>
        `).join('')}
      </table>
      <p style="text-align:center;color:#aaa;">Please restock these items as soon as possible.</p>
    </div>
  `,
});
