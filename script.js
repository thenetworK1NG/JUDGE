class SpeechToText {
    constructor() {
        this.recognition = null;
        this.isListening = false;
        this.isPaused = false;
        this.finalTranscript = '';
        this.interimTranscript = '';
        
        // DOM elements
        this.startBtn = document.getElementById('startBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.languageSelect = document.getElementById('language');
        this.continuousMode = document.getElementById('continuousMode');
        this.interimResults = document.getElementById('interimResults');
        this.transcript = document.getElementById('transcript');
        this.interimTranscriptEl = document.getElementById('interimTranscript');
        this.statusText = document.getElementById('statusText');
        this.statusDot = document.getElementById('statusDot');
        this.confidence = document.getElementById('confidence');
        this.supportStatus = document.getElementById('supportStatus');
        
        this.init();
    }
    
    init() {
        this.checkBrowserSupport();
        this.setupEventListeners();
        this.setupSpeechRecognition();
    }
    
    checkBrowserSupport() {
        // Check protocol first
        if (window.location.protocol === 'file:') {
            console.warn('Running from file:// protocol. Some features may not work. Consider using a local server.');
        }
        
        // Check for HTTPS requirement (except localhost)
        if (window.location.protocol === 'http:' && !window.location.hostname.includes('localhost') && !window.location.hostname.includes('127.0.0.1')) {
            this.supportStatus.innerHTML = '<i class="fas fa-exclamation-triangle" style="color: #f39c12;"></i> HTTPS required for speech recognition (except localhost)';
            this.disableControls();
            return;
        }
        
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            this.supportStatus.innerHTML = '<i class="fas fa-check-circle" style="color: #27ae60;"></i> Browser supports speech recognition';
            
            // Additional check for permissions
            if (navigator.permissions) {
                navigator.permissions.query({name: 'microphone'}).then(result => {
                    if (result.state === 'denied') {
                        this.supportStatus.innerHTML = '<i class="fas fa-times-circle" style="color: #e74c3c;"></i> Microphone permission denied';
                    }
                });
            }
        } else {
            this.supportStatus.innerHTML = '<i class="fas fa-times-circle" style="color: #e74c3c;"></i> Browser does not support speech recognition. Try Chrome, Edge, or Safari.';
            this.disableControls();
        }
    }
    
    disableControls() {
        this.startBtn.disabled = true;
        this.stopBtn.disabled = true;
        this.pauseBtn.disabled = true;
        this.statusText.textContent = 'Speech recognition not supported';
    }
    
    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startListening());
        this.stopBtn.addEventListener('click', () => this.stopListening());
        this.pauseBtn.addEventListener('click', () => this.pauseListening());
        this.clearBtn.addEventListener('click', () => this.clearTranscript());
        this.copyBtn.addEventListener('click', () => this.copyTranscript());
        this.downloadBtn.addEventListener('click', () => this.downloadTranscript());
        this.languageSelect.addEventListener('change', () => this.updateLanguage());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 's':
                        e.preventDefault();
                        if (!this.isListening) this.startListening();
                        break;
                    case 'x':
                        e.preventDefault();
                        this.stopListening();
                        break;
                    case 'p':
                        e.preventDefault();
                        this.pauseListening();
                        break;
                    case 'c':
                        if (e.shiftKey) {
                            e.preventDefault();
                            this.clearTranscript();
                        }
                        break;
                }
            }
        });
    }
    
    setupSpeechRecognition() {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            return;
        }
        
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        
        // Configure recognition
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.maxAlternatives = 1;
        this.recognition.lang = this.languageSelect.value;
        
        // Event handlers
        this.recognition.onstart = () => this.onStart();
        this.recognition.onresult = (event) => this.onResult(event);
        this.recognition.onerror = (event) => this.onError(event);
        this.recognition.onend = () => this.onEnd();
        this.recognition.onnomatch = () => this.onNoMatch();
        this.recognition.onspeechstart = () => this.onSpeechStart();
        this.recognition.onspeechend = () => this.onSpeechEnd();
    }
    
    startListening() {
        if (!this.recognition || this.isListening) return;
        
        // Additional permission check
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ audio: true })
                .then(() => {
                    this.initiateRecognition();
                })
                .catch((error) => {
                    console.error('Microphone access denied:', error);
                    this.updateStatus('Microphone access denied. Please allow microphone access and refresh.', 'error');
                });
        } else {
            // Fallback for older browsers
            this.initiateRecognition();
        }
    }
    
    initiateRecognition() {
        this.recognition.continuous = this.continuousMode.checked;
        this.recognition.interimResults = this.interimResults.checked;
        this.recognition.lang = this.languageSelect.value;
        
        try {
            this.recognition.start();
            this.isListening = true;
            this.isPaused = false;
            this.updateUI();
        } catch (error) {
            console.error('Error starting speech recognition:', error);
            this.updateStatus('Error starting recognition: ' + error.message, 'error');
        }
    }
    
    stopListening() {
        if (!this.recognition || !this.isListening) return;
        
        this.recognition.stop();
        this.isListening = false;
        this.isPaused = false;
        this.updateUI();
    }
    
    pauseListening() {
        if (!this.isListening) return;
        
        if (this.isPaused) {
            this.recognition.start();
            this.isPaused = false;
        } else {
            this.recognition.stop();
            this.isPaused = true;
        }
        this.updateUI();
    }
    
    onStart() {
        this.updateStatus('Listening...', 'listening');
        this.startBtn.classList.add('recording');
    }
    
    onResult(event) {
        let interimTranscript = '';
        let finalTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            const confidence = Math.round(event.results[i][0].confidence * 100);
            
            if (event.results[i].isFinal) {
                finalTranscript += transcript;
                this.confidence.textContent = confidence || '-';
            } else {
                interimTranscript += transcript;
            }
        }
        
        if (finalTranscript) {
            this.addFinalTranscript(finalTranscript);
        }
        
        if (this.interimResults.checked) {
            this.updateInterimTranscript(interimTranscript);
        }
    }
    
    onError(event) {
        let errorMessage = 'Recognition error';
        
        switch (event.error) {
            case 'no-speech':
                errorMessage = 'No speech detected';
                break;
            case 'audio-capture':
                errorMessage = 'Audio capture failed';
                break;
            case 'not-allowed':
                errorMessage = 'Microphone permission denied';
                break;
            case 'network':
                errorMessage = 'Network error';
                break;
            case 'service-not-allowed':
                errorMessage = 'Service not allowed';
                break;
            default:
                errorMessage = `Recognition error: ${event.error}`;
        }
        
        this.updateStatus(errorMessage, 'error');
        console.error('Speech recognition error:', event.error);
        
        // Auto-restart if it's a temporary error and continuous mode is on
        if (this.continuousMode.checked && ['no-speech', 'audio-capture'].includes(event.error)) {
            setTimeout(() => {
                if (this.isListening && !this.isPaused) {
                    this.recognition.start();
                }
            }, 1000);
        }
    }
    
    onEnd() {
        this.isListening = false;
        this.startBtn.classList.remove('recording');
        
        if (!this.isPaused) {
            this.updateStatus('Ready to listen', 'ready');
        } else {
            this.updateStatus('Paused', 'paused');
        }
        
        this.updateUI();
        
        // Auto-restart if continuous mode is on and not manually stopped
        if (this.continuousMode.checked && this.isPaused) {
            setTimeout(() => {
                if (this.isPaused) {
                    this.recognition.start();
                    this.isPaused = false;
                    this.isListening = true;
                    this.updateUI();
                }
            }, 100);
        }
    }
    
    onNoMatch() {
        this.updateStatus('No speech recognized', 'error');
    }
    
    onSpeechStart() {
        this.updateStatus('Speech detected', 'listening');
    }
    
    onSpeechEnd() {
        this.updateStatus('Processing...', 'listening');
    }
    
    addFinalTranscript(text) {
        // Remove placeholder if it exists
        const placeholder = this.transcript.querySelector('.placeholder');
        if (placeholder) {
            placeholder.remove();
        }
        
        const p = document.createElement('p');
        p.className = 'final-text';
        p.textContent = text.trim();
        
        // Add timestamp
        const timestamp = new Date().toLocaleTimeString();
        p.title = `Recorded at ${timestamp}`;
        
        this.transcript.appendChild(p);
        this.transcript.scrollTop = this.transcript.scrollHeight;
        
        this.finalTranscript += text + ' ';
    }
    
    updateInterimTranscript(text) {
        this.interimTranscriptEl.textContent = text;
        this.interimTranscript = text;
    }
    
    updateStatus(message, type) {
        this.statusText.textContent = message;
        this.statusDot.className = `status-dot ${type}`;
    }
    
    updateUI() {
        this.startBtn.disabled = this.isListening;
        this.stopBtn.disabled = !this.isListening;
        this.pauseBtn.disabled = !this.isListening;
        
        // Update pause button text
        if (this.isPaused) {
            this.pauseBtn.innerHTML = '<i class="fas fa-play"></i><span>Resume</span>';
        } else {
            this.pauseBtn.innerHTML = '<i class="fas fa-pause"></i><span>Pause</span>';
        }
    }
    
    updateLanguage() {
        if (this.recognition) {
            this.recognition.lang = this.languageSelect.value;
        }
    }
    
    clearTranscript() {
        this.transcript.innerHTML = '<p class="placeholder">Your speech will appear here...</p>';
        this.interimTranscriptEl.textContent = '';
        this.finalTranscript = '';
        this.interimTranscript = '';
        this.confidence.textContent = '-';
    }
    
    copyTranscript() {
        const text = this.finalTranscript.trim();
        if (!text) {
            alert('No transcript to copy');
            return;
        }
        
        navigator.clipboard.writeText(text).then(() => {
            // Show temporary success message
            const originalText = this.copyBtn.innerHTML;
            this.copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => {
                this.copyBtn.innerHTML = originalText;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy text:', err);
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Transcript copied to clipboard');
        });
    }
    
    downloadTranscript() {
        const text = this.finalTranscript.trim();
        if (!text) {
            alert('No transcript to download');
            return;
        }
        
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `transcript-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new SpeechToText();
    
    // Add some helpful tips
    console.log('%c🎤 Speech to Text System', 'color: #667eea; font-size: 16px; font-weight: bold;');
    console.log('Keyboard shortcuts:');
    console.log('Ctrl/Cmd + S: Start listening');
    console.log('Ctrl/Cmd + X: Stop listening');
    console.log('Ctrl/Cmd + P: Pause/Resume');
    console.log('Ctrl/Cmd + Shift + C: Clear transcript');
});

// Service Worker registration for offline functionality (optional)
// Only register if not running from file:// protocol
if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').then(registration => {
            console.log('SW registered: ', registration);
        }).catch(registrationError => {
            console.log('SW registration failed: ', registrationError);
        });
    });
}