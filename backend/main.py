from pathlib import Path
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from backend.routers.pages import router

app = FastAPI()

BASE_DIR = Path(__file__).resolve().parent.parent
# Подключаем статику
app.mount(
    "/static",
    StaticFiles(directory=BASE_DIR / "frontend" / "static"),
    name="static",
)
# Подключаем страницы
app.include_router(router)