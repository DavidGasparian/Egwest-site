from fastapi import APIRouter
from fastapi import Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates
from pathlib import Path
import requests
from backend.services.telegram import send_message

router = APIRouter()

BASE_DIR = Path(__file__).resolve().parent.parent.parent

templates = Jinja2Templates(
    directory=BASE_DIR / "frontend" / "templates"
)

@router.get("/", response_class=HTMLResponse)
async def index(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html"
    )


@router.get("/about", response_class=HTMLResponse)
async def about(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="about.html"
    )


@router.get("/contact", response_class=HTMLResponse)
async def contact(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="contact.html"
    )

@router.post("/contact", response_class=HTMLResponse)
async def send_contact(
        name: str = Form(...),
        nickname: str = Form(...),
        budget: str = Form(""),
        timeframe: str = Form(""),
        message: str = Form(...)):
    text = f"""Новая заявка для хуесоса Егора⚠️
Имя: {name} 
Тг-ник: {nickname}
Бюджет: {budget} 
Примерное время: {timeframe} 
Описание съемки: {message}"""
    send_message(text)
    return RedirectResponse(
        "/contact",
        status_code=303
    )