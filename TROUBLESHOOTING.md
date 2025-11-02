# 🔧 TROUBLESHOOTING GUIDE

## The speech recognition isn't working? Here's how to fix it:

### **MAIN ISSUE: You're opening the HTML file directly**

When you double-click `index.html`, it opens with `file://` protocol which has security restrictions.

### **SOLUTION 1: Use the Local Server (Recommended)**

1. **Double-click `start-server.bat`** - This will:
   - Start a local web server
   - Automatically open your browser to `http://localhost:8000`
   - The speech recognition will work properly

2. **If that doesn't work:**
   - Make sure Python is installed on your system
   - Download from: https://python.org
   - Or use alternative methods below

### **SOLUTION 2: Alternative Server Methods**

**If you have Node.js:**
```bash
npx http-server
```

**If you have Python manually:**
```bash
cd "C:\Users\user\Desktop\ears2"
python server.py
```

**Using PHP:**
```bash
php -S localhost:8000
```

**Using Live Server (VS Code Extension):**
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### **SOLUTION 3: Chrome with Disabled Security (NOT RECOMMENDED)**

Only use this for testing:
```bash
chrome.exe --disable-web-security --user-data-dir="C:\temp\chrome_dev"
```

### **BROWSER REQUIREMENTS**

✅ **Working Browsers:**
- Chrome 33+ (best support)
- Edge 79+
- Safari 14.1+
- Opera 20+

❌ **NOT Working:**
- Firefox (no Web Speech API support)
- Internet Explorer
- Old browser versions

### **PERMISSION ISSUES**

1. **Check microphone permission:**
   - Look for microphone icon in address bar
   - Click it and select "Allow"
   - Refresh the page

2. **Windows microphone settings:**
   - Go to Settings > Privacy & Security > Microphone
   - Make sure "Allow apps to access microphone" is ON
   - Make sure your browser is allowed

3. **Test microphone:**
   - Try recording in another app first
   - Check if microphone is working in Windows Sound settings

### **HTTPS REQUIREMENT**

The Web Speech API requires HTTPS except for:
- `localhost`
- `127.0.0.1`
- `file://` (limited support)

That's why using the local server fixes the issue!

### **DEBUGGING STEPS**

1. **Open browser console** (F12)
2. **Look for error messages**
3. **Check the status indicator** on the page
4. **Try different browsers**

### **STILL NOT WORKING?**

1. **Restart your browser completely**
2. **Clear browser cache and cookies**
3. **Try incognito/private mode**
4. **Check Windows audio troubleshooter**
5. **Make sure no other apps are using microphone**

### **QUICK TEST**

To verify speech recognition works in your browser:
1. Go to: https://www.google.com
2. Click the microphone icon in search box
3. Try speaking - if this works, your browser supports it

---

**The key is using the local server instead of opening HTML directly!**