# Speech to Text System

A modern, feature-rich speech-to-text application built with HTML5, CSS3, and JavaScript using the Web Speech API.

## Features

- **Real-time Speech Recognition**: Live transcription of speech to text
- **Multi-language Support**: Support for 13 languages including English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Chinese, Arabic, and Hindi
- **Continuous Mode**: Option for continuous listening without manual restart
- **Interim Results**: Display preliminary results while speaking
- **Confidence Scoring**: Shows confidence level of recognition
- **Export Options**: Copy transcript to clipboard or download as text file
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Keyboard Shortcuts**: Quick access via keyboard commands
- **Modern UI**: Clean, intuitive interface with visual feedback
- **Offline Support**: Service worker for basic offline functionality

## Browser Compatibility

This application requires a modern browser that supports the Web Speech API:

- ✅ **Chrome** (33+)
- ✅ **Edge** (79+)
- ✅ **Safari** (14.1+)
- ✅ **Opera** (20+)
- ❌ **Firefox** (No support yet)

**Note**: Microphone permission is required for the application to work.

## Getting Started

1. **Open the Application**
   - Simply open `index.html` in a supported browser
   - Or serve it through a local web server for best results

2. **Grant Microphone Permission**
   - Click "Allow" when prompted for microphone access
   - If blocked, check your browser's site settings

3. **Start Speaking**
   - Click the "Start" button or use Ctrl/Cmd + S
   - Speak clearly into your microphone
   - Watch the real-time transcription appear

## How to Use

### Basic Controls

- **Start**: Begin speech recognition
- **Stop**: End current session
- **Pause/Resume**: Temporarily pause recognition

### Settings

- **Language**: Select from 13 supported languages
- **Continuous Mode**: Keep listening until manually stopped
- **Show Interim Results**: Display preliminary text while speaking

### Actions

- **Clear**: Remove all transcribed text
- **Copy**: Copy transcript to clipboard
- **Download**: Save transcript as a text file

### Keyboard Shortcuts

- `Ctrl/Cmd + S`: Start listening
- `Ctrl/Cmd + X`: Stop listening
- `Ctrl/Cmd + P`: Pause/Resume
- `Ctrl/Cmd + Shift + C`: Clear transcript

## Technical Details

### Web Speech API

This application uses the Web Speech API's `SpeechRecognition` interface:

```javascript
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = true;
recognition.interimResults = true;
recognition.lang = 'en-US';
```

### Key Features Implementation

1. **Real-time Transcription**: Uses `interimResults` for live feedback
2. **Error Handling**: Comprehensive error management with user-friendly messages
3. **Auto-restart**: Automatic restart in continuous mode after temporary errors
4. **Responsive Design**: CSS Grid and Flexbox for adaptive layout
5. **Accessibility**: ARIA labels, keyboard navigation, and high contrast support

## File Structure

```
ears2/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript application logic
├── sw.js              # Service worker for offline support
└── README.md          # This documentation
```

## Troubleshooting

### Common Issues

1. **"Browser does not support speech recognition"**
   - Use Chrome, Edge, Safari, or Opera
   - Ensure browser is up to date

2. **"Microphone permission denied"**
   - Check browser address bar for microphone icon
   - Go to browser settings → Site permissions → Microphone
   - Reload the page after granting permission

3. **No speech detected**
   - Check microphone is working in other applications
   - Speak louder or closer to microphone
   - Try different language setting

4. **Recognition stops unexpectedly**
   - Enable "Continuous Mode" for longer sessions
   - Check internet connection (API requires network)

### Performance Tips

- **Good Audio Quality**: Use a quality microphone for better accuracy
- **Clear Speech**: Speak clearly and at moderate pace
- **Quiet Environment**: Minimize background noise
- **Stable Internet**: Recognition requires internet connection

## Privacy & Security

- **Local Processing**: Most speech processing happens locally in the browser
- **No Data Storage**: Transcripts are not saved permanently unless downloaded
- **Microphone Access**: Only used during active recognition sessions
- **No Server Communication**: All data stays in your browser

## Customization

### Adding New Languages

To add more languages, update the language select options in `index.html`:

```html
<option value="language-code">Language Name</option>
```

### Styling

Modify `styles.css` to customize:
- Colors and themes
- Layout and spacing
- Animations and transitions
- Responsive breakpoints

### Functionality

Extend `script.js` to add:
- Voice commands
- Auto-punctuation
- Text formatting
- Integration with other APIs

## Browser-Specific Notes

### Chrome
- Best performance and accuracy
- Full feature support
- Most reliable continuous mode

### Safari
- Good performance on macOS/iOS
- May require user interaction to start
- Some features limited on iOS

### Edge
- Excellent performance
- Full feature compatibility
- Good integration with Windows

## Future Enhancements

Potential improvements for future versions:

- **Voice Commands**: Navigate interface with voice
- **Auto-punctuation**: Intelligent punctuation insertion
- **Speaker Recognition**: Identify different speakers
- **Real-time Translation**: Translate speech to different languages
- **Custom Vocabulary**: Add domain-specific terms
- **Audio Recording**: Save audio alongside transcript
- **Cloud Sync**: Sync transcripts across devices

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues, feature requests, or pull requests to improve this speech-to-text system.

---

**Enjoy using the Speech to Text System!** 🎤