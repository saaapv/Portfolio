#!/usr/bin/env python3
"""
Genera los CV de ejemplo (1 página, ES y EN) en public/cv/ con el contenido del
sitio (messages + content/data). Son PLACEHOLDERS: Santiago los reemplaza por
su CV real con el mismo nombre de archivo.

Uso: python3 scripts/generate-cv-placeholders.py   (requiere `pip install reportlab`)
"""
import json
import re
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "cv"
EXP = (ROOT / "content/data/experience.ts").read_text(encoding="utf-8")
SKILLS = (ROOT / "content/data/skills.ts").read_text(encoding="utf-8")
SITE = (ROOT / "content/data/site.ts").read_text(encoding="utf-8")

email = re.search(r'email:\s*"([^"]+)"', SITE).group(1)
phone = re.search(r'phone:\s*"([^"]+)"', SITE).group(1)
linkedin = re.search(r'linkedin:\s*"([^"]+)"', SITE).group(1)

entries = re.findall(
    r'company:\s*"([^"]+)",\s*role_es:\s*"([^"]+)",\s*role_en:\s*"([^"]+)".*?kind:\s*"(\w+)"',
    EXP, re.S,
)
skills_by_cat: dict[str, list[str]] = {}
for name, cat in re.findall(r'\{ name: "([^"]+)", category: "(\w+)"', SKILLS):
    skills_by_cat.setdefault(cat, []).append(name)

L = {
    "es": {
        "role": "Ingeniero de Sistemas y Artista",
        "exp": "Experiencia", "edu": "Formación", "skills": "Habilidades", "lang": "Idiomas",
        "langs": "Español (nativo) · Inglés B2",
        "edu_items": ["Ingeniería de Sistemas — Universidad Mariana", "VIPRI — Inglés nivel B2"],
        "note": "DOCUMENTO DE EJEMPLO generado con el contenido del sitio. REEMPLAZAR con el CV real de Santiago.",
        "cats": {"frontend": "Frontend", "backend": "Backend", "security": "Seguridad", "it": "IT / Redes",
                 "data": "Datos", "ecommerce": "E-commerce", "crm": "CRM", "art": "Arte", "video": "Video", "design": "Diseño"},
    },
    "en": {
        "role": "Systems Engineer & Artist",
        "exp": "Experience", "edu": "Education", "skills": "Skills", "lang": "Languages",
        "langs": "Spanish (native) · English B2",
        "edu_items": ["Systems Engineering — Universidad Mariana", "VIPRI — English B2 level"],
        "note": "SAMPLE DOCUMENT generated from the site content. REPLACE with Santiago's real CV.",
        "cats": {"frontend": "Frontend", "backend": "Backend", "security": "Security", "it": "IT / Networks",
                 "data": "Data", "ecommerce": "E-commerce", "crm": "CRM", "art": "Art", "video": "Video", "design": "Design"},
    },
}

ink = colors.HexColor("#111827")
muted = colors.HexColor("#4b5563")
cyan = colors.HexColor("#0284c7")
H = lambda **k: ParagraphStyle("x", fontName=k.pop("font", "Helvetica"), textColor=k.pop("color", ink), **k)

for loc in ("es", "en"):
    m = json.loads((ROOT / "messages" / f"{loc}.json").read_text(encoding="utf-8"))
    t = L[loc]
    doc = SimpleDocTemplate(
        str(OUT / f"Santiago-Pantoja-CV-{loc.upper()}.pdf"), pagesize=A4,
        leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=14 * mm,
        title=f"Santiago Pantoja — CV ({loc.upper()})", author="Santiago Pantoja",
    )
    s_name = H(font="Helvetica-Bold", fontSize=24, leading=28)
    s_role = H(fontSize=12, leading=15, color=cyan)
    s_body = H(fontSize=9.5, leading=13, color=muted)
    s_h = H(font="Helvetica-Bold", fontSize=11, leading=14, spaceBefore=10, spaceAfter=3, color=cyan)
    s_item = H(fontSize=10, leading=13)
    s_note = H(font="Helvetica-Oblique", fontSize=8, leading=10, color=colors.HexColor("#b91c1c"))

    flow = [
        Paragraph("Santiago Pantoja", s_name),
        Paragraph(t["role"], s_role),
        Spacer(1, 3),
        Paragraph(f"Medellín, Colombia · {email} · {phone}<br/>{linkedin}", s_body),
        Spacer(1, 6),
        Paragraph(m["hero"]["bio"], s_body),
        HRFlowable(width="100%", thickness=0.6, color=colors.HexColor("#d1d5db"), spaceBefore=6),
        Paragraph(t["exp"], s_h),
    ]
    for company, role_es, role_en, kind in entries:
        if kind != "work":
            continue
        role = role_es if loc == "es" else role_en
        flow.append(Paragraph(f"<b>{company}</b> — {role}", s_item))
    flow.append(Paragraph(t["edu"], s_h))
    for item in t["edu_items"]:
        flow.append(Paragraph(item, s_item))
    flow.append(Paragraph(t["skills"], s_h))
    for cat, names in skills_by_cat.items():
        flow.append(Paragraph(f"<b>{t['cats'][cat]}:</b> {', '.join(names)}", s_body))
    flow.append(Paragraph(t["lang"], s_h))
    flow.append(Paragraph(t["langs"], s_item))
    flow.append(Spacer(1, 14))
    flow.append(Paragraph(t["note"], s_note))
    doc.build(flow)
    print("✔", doc.filename)
