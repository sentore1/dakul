# How to Get Your Groq API Key

## Quick Start (5 Minutes)

### Step 1: Visit Groq Console
Go to: **https://console.groq.com**

### Step 2: Create Account
1. Click "Sign Up" (top right)
2. Sign up with:
   - Google account (fastest), OR
   - GitHub account, OR
   - Email address

### Step 3: Verify Email
- Check your email inbox
- Click the verification link
- Return to Groq console

### Step 4: Create API Key
1. Once logged in, go to **API Keys** section
2. Click **"Create API Key"** button
3. Give it a name: `Dakul Cosmetics Alice`
4. Click **Create**
5. **IMPORTANT**: Copy the key immediately!
   - It starts with `gsk_`
   - You can only see it once!
   - Keep it secure and private

### Step 5: Add to Your Project
1. Open `G:\dakul\.env.local`
2. Find this line:
   ```
   GROQ_API_KEY=your_groq_api_key_here
   ```
3. Replace `your_groq_api_key_here` with your actual key:
   ```
   GROQ_API_KEY=gsk_abc123xyz789...
   ```
4. Save the file

### Step 6: Restart Server
In your terminal:
1. Stop the dev server (Ctrl+C)
2. Start it again: `npm run dev`

## Done! 🎉

Alice is now ready to chat with your customers!

Test it:
1. Open your website
2. Click "Ask Alice" in the header
3. Type a question like: "What products do you recommend for dry skin?"
4. Watch Alice respond!

## Free Tier Limits

Groq's free tier is **very generous**:
- ✅ 30 requests per minute
- ✅ 14,400 requests per day
- ✅ No credit card required
- ✅ Perfect for getting started

This is more than enough for most small to medium websites!

## Troubleshooting

### Can't see "Ask Alice" button?
- Make sure you saved `.env.local`
- Restart your dev server
- Clear browser cache (Ctrl+Shift+R)

### "Failed to get response" error?
- Double-check your API key in `.env.local`
- Make sure it starts with `gsk_`
- No extra spaces before or after the key
- Restart dev server after adding key

### Still not working?
Check the browser console (F12) for detailed error messages.

## Security Tips

🔒 **Never share your API key publicly**
🔒 **Don't commit it to Git** (already in .gitignore)
🔒 **Don't post it in Discord/Slack**
🔒 **Regenerate if accidentally exposed**

## Get Started Now!

👉 **https://console.groq.com**
