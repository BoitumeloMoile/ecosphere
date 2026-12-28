| Person A (frontend) | Person B (backend) |
|---|---|
| Chat screen, dashboard, planner UI | API, Gemini, database, accounts |

Work on branches, open a pull request, and the other person reviews it.

API: POST /api/chat
Request:  {"message": "text", "isAdult": true, "history": [{"role": "user"|"model", "text": "..."}]}
Response: {"reply": "text"} or {"error": "text"}
