# Verification Plan

## Automated Tests

To ensure the backend works reliably:
1. `pytest tests/api/test_auth.py`
2. `pytest tests/api/test_sessions.py`
3. `pytest tests/services/test_ai_pipeline.py`

## Manual Stress & Edge Case Tests

Run the following scenarios before releasing to production:

1. **WebSocket stress test**: Simulate a 60-minute session by streaming a pre-recorded audio file at 1x speed using a load testing tool or Python script. Verify that memory consumption on the WebSocket server remains stable and doesn't grow unbounded.
2. **Concurrent sessions test**: Have two users on different devices record simultaneously. Verify that speaker IDs and transcripts do not cross-pollinate.
3. **Token expiry test**: Use a short-lived access token (e.g., 1 minute). Start a recording and let the token expire. Verify that the client transparently refreshes the token without dropping the active WebSocket connection.
4. **Large file test**: Upload a 90-minute MP3 file. Ensure the HTTP request returns quickly (202 Accepted) and the Celery job successfully completes diarization and transcription without timing out.
5. **Speaker rename round-trip**: Go to a session detail view. Rename "Speaker 1" to "Alice". Re-export the PDF. Verify "Alice" replaces "Speaker 1" everywhere in the output.
6. **End-to-End Demo**: Run `python demo_script.py` and verify that the 3-minute simulated meeting generates the expected summary, action items, and PDF file.
