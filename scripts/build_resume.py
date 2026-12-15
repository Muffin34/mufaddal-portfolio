"""Build the text-readable portfolio resume from the shared experience content."""
import json
import os
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, KeepTogether, HRFlowable

ROOT = Path(__file__).resolve().parents[1]
content = json.loads((ROOT / "src/content/home.json").read_text(encoding="utf-8"))
font_dir = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"
pdfmetrics.registerFont(TTFont("Resume", str(font_dir / "arial.ttf")))
pdfmetrics.registerFont(TTFont("ResumeBold", str(font_dir / "arialbd.ttf")))
pdfmetrics.registerFontFamily("Resume", normal="Resume", bold="ResumeBold")
ink, muted, teal = colors.HexColor("#20282b"), colors.HexColor("#526169"), colors.HexColor("#28644f")
styles = {
    "name": ParagraphStyle("name", fontName="ResumeBold", fontSize=25, leading=29, textColor=ink, spaceAfter=5),
    "role": ParagraphStyle("role", fontName="ResumeBold", fontSize=11, leading=15, textColor=teal, spaceAfter=5),
    "contact": ParagraphStyle("contact", fontName="Resume", fontSize=9, leading=13, textColor=muted, spaceAfter=7),
    "heading": ParagraphStyle("heading", fontName="ResumeBold", fontSize=11, leading=15, textColor=teal, spaceBefore=12, spaceAfter=5),
    "body": ParagraphStyle("body", fontName="Resume", fontSize=10, leading=13.5, textColor=ink, spaceAfter=5, alignment=TA_LEFT),
    "job": ParagraphStyle("job", fontName="ResumeBold", fontSize=10, leading=14, textColor=ink, spaceBefore=7, spaceAfter=2),
    "meta": ParagraphStyle("meta", fontName="Resume", fontSize=9, leading=12, textColor=muted, spaceAfter=3),
    "bullet": ParagraphStyle("bullet", fontName="Resume", fontSize=9.5, leading=13, textColor=ink, leftIndent=10, firstLineIndent=-8, spaceAfter=3),
}
story = []
def p(text, style="body"):
    return Paragraph(text, styles[style])
def section(title):
    story.append(p(title, "heading"))
    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#d8e0e3"), spaceAfter=6))

story.extend([
    p("Mufaddal Kachwala", "name"),
    p(content["hero"]["highlight"], "role"),
    p('Nagpur, India | <link href="mailto:mufaddal244.mk@gmail.com">mufaddal244.mk@gmail.com</link><br/>'
      '<link href="https://mufaddalkachwala.netlify.app/">mufaddalkachwala.netlify.app</link> | '
      '<link href="https://linktr.ee/MufaddalKach">linktr.ee/MufaddalKach</link>', "contact"),
    p("Motion graphics designer with 6+ years across learning, product and brand content. "
      "Hands-on in storyboarding, Gen AI visuals, animation, editing and sound. "
      "Produced 300+ videos, led 10+ creatives and built repeatable workflows from brief to delivery."),
])
section("Experience")
for job in content["experiences"]:
    highlights = job["highlights"][:3] if job["company"] in ["FireWalker Apps", "Thinketh Media"] else job["highlights"][:1]
    block = [p(escape(job["title"]), "job"), p(escape(f'{job["company"]} | {job["period"]}'), "meta")]
    if job.get("engagement"):
        block.append(p(escape(job["engagement"]), "meta"))
    block.extend(p("- " + escape(item.rstrip(".")) + ".", "bullet") for item in highlights)
    story.append(KeepTogether(block))

def project(title, path, description):
    link = f'<link href="https://mufaddalkachwala.netlify.app/{path}" color="#28644f"><b><u>{title}</u></b></link>'
    story.append(p(f'{link}: {description}'))

section("Selected Work & Recognition")
project("TB365", "#product-motion", "SaaS-style product film. Animated the interface, timed transitions to sound and edited the final film.")
project("AI e-learning", "work#learning", "30+ modules and intro films. Storyboards, Gen AI visuals, After Effects animation, sound and final QA.")
project("Hostile Fire Events", "work#interactive-demo", "Interactive learning prototype. Scripting, storyboards, shot creation, UI design, Gen AI, voiceover and visual effects. Creative production, not software development.")
project("2026 Telly Awards", "#awards", "Contributed to two winning education projects: <i>Finding Your Purpose</i> and <i>Making the Syllabus Your Superpower</i>, Craft - Use of Generative AI.")

section("Skills & Tools")
story.append(p('<b>Core:</b> Motion graphics, visual storytelling, 2D/3D animation, compositing, editing, sound, team leadership and production planning.'))
story.append(p('<b>Tools:</b> After Effects, Premiere Pro, Illustrator, Photoshop, Blender, Figma, 3ds Max, V-Ray, Substance Painter, PlayCanvas and Gen AI workflows.'))
section("Education")
story.append(p('MAAC Institute | Diploma in 3D Design | 2018 - 2020<br/>RCOEM | Industrial Engineering | 2017 - 2018'))

output = ROOT / "public/uploads/mufaddal-kachwala-resume.pdf"
doc = SimpleDocTemplate(str(output), pagesize=A4, rightMargin=40, leftMargin=40, topMargin=32, bottomMargin=32,
                        title="Mufaddal Kachwala - Senior AI-Powered Motion Graphics Designer", author="Mufaddal Kachwala")
doc.build(story)
print(output)
