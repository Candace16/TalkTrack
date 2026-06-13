export class TalkTrackWebSocket {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private isConnecting = false;

  constructor(sessionId: string, token: string) {
    const wsBaseUrl = process.env.WS_URL || 'ws://localhost:8080/ws/stream';
    this.url = `${wsBaseUrl}/${sessionId}?token=${token}`;
  }

  connect() {
    if (this.isConnecting || this.ws?.readyState === WebSocket.OPEN) return;
    this.isConnecting = true;

    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      console.log('WebSocket connected');
      this.isConnecting = false;
      this.reconnectAttempts = 0;
    };

    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('WS Message:', data);
    };

    this.ws.onclose = () => {
      console.log('WebSocket disconnected');
      this.isConnecting = false;
      this.attemptReconnect();
    };

    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
  }

  private attemptReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('Max WebSocket reconnect attempts reached');
      return;
    }

    this.reconnectAttempts++;
    // Exponential backoff: 250ms -> 500ms -> 1s -> 2s -> max 30s
    const timeout = Math.min(250 * Math.pow(2, this.reconnectAttempts - 1), 30000);
    
    console.log(`Attempting reconnect in ${timeout}ms...`);
    setTimeout(() => this.connect(), timeout);
  }

  sendAudioChunk(base64Data: string) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type: 'audio_chunk', data: base64Data }));
    } else {
      // Logic to buffer chunks when disconnected goes here
      console.warn('WS disconnected. Buffering chunk...');
    }
  }

  endStream() {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type: 'end_stream' }));
    }
  }

  disconnect() {
    this.maxReconnectAttempts = 0; // Prevent reconnect
    this.ws?.close();
  }
}
