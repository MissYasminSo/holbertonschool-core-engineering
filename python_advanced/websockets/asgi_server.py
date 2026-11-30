from starlette.applications import Starlette
from starlette.routing import WebSocketRoute, Mount
from starlette.staticfiles import StaticFiles
from starlette.websockets import WebSocketDisconnect

clients = set()

async def ws_endpoint(websocket):
    await websocket.accept()
    clients.add(websocket)
    try:
        while True:
            message = await websocket.receive_text()
            for client in clients:
                await client.send_text(message)
    except WebSocketDisconnect:
        clients.remove(websocket)

app = Starlette(routes=[
    WebSocketRoute("/ws", ws_endpoint),
    Mount("/", StaticFiles(directory=".", html=True)),
])

