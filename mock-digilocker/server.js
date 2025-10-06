const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));

app.get("/oauth", (req, res) => {
	const { wallet, redirect_uri } = req.query;

	res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>DigiLocker Authentication</title>
        <style>
            body { font-family: Arial, sans-serif; max-width: 500px; margin: 50px auto; padding: 20px; }
            .logo { color: #1e40af; font-size: 24px; font-weight: bold; text-align: center; margin-bottom: 30px; }
            .form { background: #f8f9fa; padding: 30px; border-radius: 8px; border: 1px solid #dee2e6; }
            button { background: #1e40af; color: white; padding: 12px 24px; border: none; border-radius: 4px; cursor: pointer; width: 100%; margin-top: 20px; }
            button:hover { background: #1d4ed8; }
            .info { background: #e3f2fd; padding: 15px; border-radius: 4px; margin-bottom: 20px; }
        </style>
    </head>
    <body>
        <div class="logo">🔐 DigiLocker</div>
        <form class="form" action="/authorize" method="post">
            <div class="info">
                <strong>ZCage</strong> is requesting access to verify your identity using:
                <ul>
                    <li>Aadhaar verification status</li>
                    <li>Age confirmation (18+)</li>
                    <li>Nationality verification</li>
                </ul>
                <p><strong>Wallet:</strong> ${wallet}</p>
            </div>
            
            <div style="margin: 20px 0;">
                <label style="display: block; margin-bottom: 10px;">
                    <input type="checkbox" required> I authorize ZCage to verify my identity
                </label>
                <label style="display: block;">
                    <input type="checkbox" required> I am 18+ years old and Indian citizen
                </label>
            </div>
            
            <input type="hidden" name="wallet" value="${wallet}" />
            <input type="hidden" name="redirect_uri" value="${redirect_uri}" />
            <button type="submit">Authorize ZCage</button>
        </form>
    </body>
    </html>
  `);
});

app.post("/authorize", (req, res) => {
	const { wallet, redirect_uri } = req.body;

	// Simulate successful authorization
	setTimeout(() => {
		res.redirect(
			`${redirect_uri}?code=auth_success&wallet=${wallet}&verified=true`
		);
	}, 1000);
});

app.listen(3001, () => {
	console.log("Mock DigiLocker server running on http://localhost:3001");
});
