# ODRS Booking Website

A professional booking and payment portal developed for **ODRS TEAM (One Day • One Revolution • One Solution)**.

Users can register for ODRS services, complete payment using a QR code, and receive instant email confirmations.

🔗 **Live Website:** [Open Website 🚀](https://odrs-booking-page.vercel.app/)

---

## 💼 Services Available

| Service | Price |
|---------|------:|
| SkillRack Program Count | ₹800 |
| SkillRack Test | ₹50 |
| Manual Writing | ₹500 |
| Online Certifications | ₹100 |
| Project Works | ₹500 |
| Record Works | ₹350 |
| GitHub Project Works | ₹300 |
| GitHub Open Source Contribution | ₹300 per one contribution |
| GitHub 50+ Star | ₹150 |
| Portfolio Build | ₹300 |
| Resume Build | ₹100 |
| CodeChef Coding ID Sale | ₹600 |
| AtCoder Coding ID Sale | ₹600 |
| CodeForces Coding ID Sale | ₹800 |
| IEEE Research Paper | ₹5000 |
| IEEE Paper + Project Sale | ₹8000 |
---

## Booking Workflow

1. User enters booking details.
2. Clicks **Next** and receives a six-digit SMS OTP at the entered Indian mobile number.
3. OTP is verified on the server through Twilio Verify. The payment page remains locked until verification succeeds.
4. User scans the payment QR and submits the booking acknowledgement.
5. ODRS confirmation emails are sent and the booking is saved to ODRS History with phone verification marked as verified.

## SMS OTP Setup (required before live use)

Create a **Twilio Verify Service** and configure these environment variables in the ODRS Booking Vercel project:

- `TWILIO_API_KEY_SID` (Twilio API Key SID)
- `TWILIO_API_KEY_SECRET` (matching API Key secret)
- `TWILIO_VERIFY_SERVICE_SID`
- `ODRS_OTP_SECRET` (long random secret)

Set the **same `ODRS_OTP_SECRET`** in the History Vercel project. Keep all secrets in Vercel Environment Variables only, never in GitHub or frontend code. Confirm that the Twilio account and Verify service are enabled for SMS delivery to India. If you use a Twilio trial account, recipient numbers must be verified in Twilio first. Redeploy both Vercel projects after setting the variables.

The OTP proof is signed server-side, expires after 30 minutes, and is validated again by the History API before a booking is stored. Twilio controls OTP expiry and verification attempts; configure service-level rate limits in Twilio as appropriate.

1. User enters:

   * Name
   * Email
   * Phone Number
   * Service Required
   * Branch & Department

2. Clicks **Next**

3. Redirected to Payment Page

4. Scans QR Code and completes payment

5. Checks acknowledgement checkbox

6. Clicks **Submit**

7. ODRS Team receives booking details via email

8. Student receives confirmation email automatically

---

## ODRS TEAM

**One Day • One Revolution • One Solution**

---

## Author

Sethu Madhavan P

GitHub:
https://github.com/sethumadhavan505

---

## License

This project was developed by ODRS TEAM for educational and service purposes.

It is licensed under the MIT License. See the LICENSE file for more information.
