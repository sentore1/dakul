# Alice AI Chat Assistant Setup

## Overview
Alice is an AI-powered skincare assistant integrated into the Dakul Cosmetics website using Groq API with the Llama 3.3 70B model.

## Features
- 🤖 AI-powered skincare advice
- 💬 Real-time chat interface
- 🎯 Context-aware product recommendations
- 📱 Beautiful modal design
- ⚡ Fast responses using Groq
- 🌟 Personalized to Dakul Cosmetics brand

## Setup Instructions

### 1. Get Groq API Key
1. Go to https://console.groq.com
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key

### 2. Install Groq SDK
Run this command in your project:
```bash
npm install groq-sdk
```

### 3. Add API Key to Environment
Open `.env.local` and add your Groq API key:
```env
GROQ_API_KEY=gsk_your_actual_groq_api_key_here
```

### 4. Restart Development Server
After adding the API key:
```bash
# Stop the server (Ctrl+C)
# Then restart:
npm run dev
```

## How It Works

### Frontend (`components/AliceChat.tsx`)
- Beautiful modal interface
- Chat bubbles for user and assistant
- Loading states with animations
- Error handling
- Mobile responsive

### Backend (`app/api/chat/route.ts`)
- Groq API integration
- Llama 3.3 70B model
- System prompt with Dakul Cosmetics context
- Product knowledge and recommendations
- Error handling

### Navigation (`components/SiteHeader.tsx`)
- "Ask Alice" button in header
- Opens chat modal on click
- Available on all pages

## Alice's Capabilities

Alice can help customers with:
- **Product Recommendations**: Suggest products based on skin type and concerns
- **Skincare Advice**: Answer questions about ingredients and routines
- **Product Information**: Explain product usage and benefits
- **Category Navigation**: Guide to Skin Care, Makeup, Hair, Body, Tools
- **Store Information**: Share location, hours, contact details
- **Order Help**: Explain shipping, returns, and policies

## System Prompt
Alice is programmed with:
- Dakul Cosmetics brand information
- Store location and contact details
- Product categories
- Shipping and return policies
- Professional skincare knowledge
- Warm, friendly personality

## Model Details
- **Provider**: Groq (ultra-fast inference)
- **Model**: llama-3.3-70b-versatile
- **Temperature**: 0.7 (balanced creativity)
- **Max Tokens**: 500 (concise responses)
- **Response Time**: ~1-2 seconds

## User Experience

### Opening Chat
1. Click "Ask Alice" button in header
2. Modal opens with welcome message
3. Chat history preserved during session

### Chatting
1. Type question in input field
2. Press Enter or click Send
3. Alice responds in 1-2 seconds
4. Continue conversation naturally

### Closing Chat
- Click X button in header
- Click outside modal
- Chat history preserved until page refresh

## Example Conversations

**User**: "What products do you recommend for dry skin?"
**Alice**: "For dry skin, I recommend starting with a gentle hydrating cleanser, followed by a serum with hyaluronic acid, and finishing with a rich moisturizer. We have excellent options in our Skin Care category..."

**User**: "Do you have sunscreen?"
**Alice**: "Yes! Sunscreen is essential for protecting your skin. We carry various SPF products in our Skin Care section. I recommend SPF 30 or higher for daily use..."

**User**: "What are your store hours?"
**Alice**: "We're located at Chic Building F1, E054A, KN 2 Ave, Kigali, Rwanda. For specific hours or to schedule a consultation, please call us at +250 787 060 823..."

## Fallback Behavior
If Groq API is unavailable:
- Shows friendly error message
- Provides phone contact information
- User can retry their question

## Privacy & Security
- No conversation data is stored
- API key kept server-side only
- Secure HTTPS communication
- No personal data collected

## Cost Considerations
- Groq offers generous free tier
- Llama 3.3 70B is cost-effective
- Monitor usage in Groq console
- Set up billing alerts if needed

## Troubleshooting

### "Failed to get response"
- Check GROQ_API_KEY in .env.local
- Verify API key is valid
- Restart development server
- Check Groq console for quota

### Modal not opening
- Check browser console for errors
- Verify AliceChat import in SiteHeader
- Clear browser cache

### Slow responses
- Groq is typically very fast (~1-2s)
- Check internet connection
- Monitor Groq status page

## Future Enhancements
- 📊 Save conversation history
- 🛍️ Direct product links in responses
- 📧 Email conversation transcript
- 🌍 Multi-language support
- 📈 Analytics on common questions
- 🔗 Integration with product database

## Success! 🎉

Alice is now live and ready to help your customers with:
✅ Skincare advice 24/7
✅ Product recommendations
✅ Store information
✅ Fast, intelligent responses
✅ Beautiful user experience

Click "Ask Alice" in the header to test it out!
