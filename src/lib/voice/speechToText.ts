export interface SpeechRecognitionResult {
  transcript: string;
  isFinal: boolean;
}

export function isSpeechRecognitionSupported(): boolean {
  return typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
}

export function startListening(onResult: (text: string) => void, onError?: (err: any) => void) {
  if (!isSpeechRecognitionSupported()) {
    console.warn('Speech recognition not supported in this browser.');
    return null;
  }
  const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  const recognition = new SpeechRec();
  recognition.lang = 'en-NG'; // Nigerian English locale
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event: any) => {
    const transcript = event.results[0][0].transcript;
    onResult(transcript);
  };

  recognition.onerror = (err: any) => {
    if (onError) onError(err);
  };

  recognition.start();
  return recognition;
}
