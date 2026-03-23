from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="JUE Landing Page API",
    description="Backend API for the Japan University of Economics landing page",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class FeaturedItem(BaseModel):
    id: int
    title: str
    category: str
    date: str
    image: str


class NewsItem(BaseModel):
    id: int
    date: str
    tag: str
    title: str


class EventItem(BaseModel):
    id: int
    date: str
    tag: str
    title: str


class TimesArticle(BaseModel):
    id: int
    title: str
    tag: str
    excerpt: str
    image: str


# ─── JUE Data ───────────────────────────────────────────────

FEATURED_DATA = [
    FeaturedItem(id=1, title="JUE Partners with Global Tech Leaders for AI Business Program", category="Partnership", date="March 20, 2026", image="/images/jue_tokyo_campus.png"),
    FeaturedItem(id=2, title="International Student Enrollment Reaches Record High at Tokyo Campus", category="Global", date="March 15, 2026", image="/images/jue_global_students.png"),
    FeaturedItem(id=3, title="New Digital Business Management Department Launches", category="Academics", date="March 10, 2026", image="/images/jue_economics_class.png"),
    FeaturedItem(id=4, title="Esports & Anime Industry Course Draws Worldwide Attention", category="Innovation", date="March 5, 2026", image="/images/jue_campus_main.png"),
    FeaturedItem(id=5, title="Kobe Campus Commerce Students Win National Business Competition", category="Achievement", date="Feb 28, 2026", image="/images/jue_kobe_campus.png"),
]

NEWS_DATA = [
    NewsItem(id=1, date="2026.03.22", tag="Global", title="JUE Tokyo campus welcomes largest international cohort from 40+ countries"),
    NewsItem(id=2, date="2026.03.18", tag="Research", title="Faculty of Economics publishes groundbreaking study on Asian digital economies"),
    NewsItem(id=3, date="2026.03.14", tag="Innovation", title="Esports & Anime Industry Course students launch award-winning mobile game"),
    NewsItem(id=4, date="2026.03.10", tag="Partnership", title="JUE signs exchange agreement with 5 new European business schools"),
    NewsItem(id=5, date="2026.03.06", tag="Achievement", title="Management students win Japan National Entrepreneurship Challenge"),
    NewsItem(id=6, date="2026.03.02", tag="Campus", title="Fukuoka Dazaifu campus library renovation unveils new digital learning center"),
]

EVENTS_DATA = [
    EventItem(id=1, date="2026.04.05", tag="Ceremony", title="Spring Entrance Ceremony 2026 — All Campuses"),
    EventItem(id=2, date="2026.04.12", tag="Open Campus", title="Tokyo Shibuya Campus Open Day for Prospective Students"),
    EventItem(id=3, date="2026.04.20", tag="Symposium", title="International Symposium on Digital Business Innovation"),
    EventItem(id=4, date="2026.05.01", tag="Career", title="JUE Job Fair — 200+ Companies Recruiting"),
    EventItem(id=5, date="2026.05.15", tag="Cultural", title="Dazaifu Campus Festival — Cultural Exchange Week"),
]

TIMES_DATA = [
    TimesArticle(id=1, title="From Fukuoka to the World — JUE Graduates Making an Impact", tag="Feature Story", excerpt="Following the journeys of JUE alumni who are shaping global business.", image="/images/jue_graduation.png"),
    TimesArticle(id=2, title="The Tsuzuki Vision: Individuality as the Foundation", tag="Philosophy", excerpt="How JUE's founding principle shapes modern education.", image="/images/jue_campus_main.png"),
    TimesArticle(id=3, title="Digital Business: Japan's New Frontier", tag="Innovation", excerpt="Inside JUE's cutting-edge Digital Business Management department.", image="/images/jue_tokyo_campus.png"),
    TimesArticle(id=4, title="Kobe Commerce: Where East Meets West", tag="Campus Life", excerpt="The unique international atmosphere of JUE's Kobe campus.", image="/images/jue_kobe_campus.png"),
]


@app.get("/")
async def root():
    return {"message": "Japan University of Economics API", "version": "2.0.0"}


@app.get("/api/featured", response_model=list[FeaturedItem])
async def get_featured():
    return FEATURED_DATA


@app.get("/api/news", response_model=list[NewsItem])
async def get_news():
    return NEWS_DATA


@app.get("/api/events", response_model=list[EventItem])
async def get_events():
    return EVENTS_DATA


@app.get("/api/keio-times", response_model=list[TimesArticle])
async def get_jue_times():
    return TIMES_DATA


@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "university": "Japan University of Economics"}
