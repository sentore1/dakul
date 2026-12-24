@echo off
echo ========================================
echo Live Chat Feature Setup
echo ========================================
echo.
echo This will set up the database tables for the live chat feature.
echo.
echo Option 1: Automatic Setup (via Node.js)
echo Option 2: Manual Setup (copy SQL to Supabase Dashboard)
echo.
set /p choice="Choose option (1 or 2): "

if "%choice%"=="1" (
    echo.
    echo Running automatic setup...
    node setup-chat-tables.js
) else (
    echo.
    echo ========================================
    echo Manual Setup Instructions
    echo ========================================
    echo.
    echo 1. Open your web browser
    echo 2. Go to: https://supabase.com/dashboard
    echo 3. Select your project
    echo 4. Click on "SQL Editor" in the left sidebar
    echo 5. Click "New Query"
    echo 6. Open the file: create-chat-tables.sql
    echo 7. Copy ALL the SQL code
    echo 8. Paste it into the SQL Editor
    echo 9. Click "Run" button
    echo.
    echo After running the SQL:
    echo 10. Go to Database ^> Replication
    echo 11. Enable replication for:
    echo     - chat_conversations
    echo     - chat_messages
    echo.
    echo ========================================
    echo.
    echo Press Enter to open the SQL file...
    pause >nul
    notepad create-chat-tables.sql
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Test the live chat:
echo 1. Start your dev server: npm run dev
echo 2. Visit any product page
echo 3. Click the blue chat button (bottom right)
echo 4. Send a test message
echo 5. Go to /admin and click "Live Chat" tab
echo.
pause
