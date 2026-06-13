from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends
import json
import uuid

router = APIRouter()

class ConnectionManager:
    def __init__(self):
        self.active_connections: dict[str, WebSocket] = {}

    async def connect(self, websocket: WebSocket, session_id: str):
        await websocket.accept()
        self.active_connections[session_id] = websocket

    def disconnect(self, session_id: str):
        if session_id in self.active_connections:
            del self.active_connections[session_id]

manager = ConnectionManager()

@router.websocket("/ws/stream/{session_id}")
async def websocket_endpoint(websocket: WebSocket, session_id: str, token: str = None):
    # In a real app, validate the token here
    await manager.connect(websocket, session_id)
    try:
        audio_buffer = bytearray()
        chunk_count = 0
        
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)
            
            if message.get("type") == "audio_chunk":
                # Handle audio chunk buffering here (Sliding window of 2 seconds)
                # Assuming 16kHz, mono, 16-bit PCM: 250ms = 8000 bytes
                chunk_data = message.get("data")
                if chunk_data:
                    # In reality, decode base64 first: base64.b64decode(chunk_data)
                    audio_buffer.extend(chunk_data.encode('utf-8'))
                    
                # Keep last 2 seconds (16000 * 2 * 2 = 64000 bytes)
                if len(audio_buffer) > 64000:
                    audio_buffer = audio_buffer[-64000:]
                    
                chunk_count += 1
                if chunk_count % 4 == 0:
                    # Process every 1 second
                    pass
            elif message.get("type") == "end_stream":
                # Trigger Celery task to finalize processing
                await websocket.send_json({"type": "processing_started", "session_id": session_id})
                break
    except WebSocketDisconnect:
        manager.disconnect(session_id)
