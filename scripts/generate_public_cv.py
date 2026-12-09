from __future__ import annotations

from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.platypus import (
    HRFlowable,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "documents" / "mm-golam-hafiz-academic-cv.pdf"

INK = colors.HexColor("#15231f")
SOFT = colors.HexColor("#42524d")
BLUE = colors.HexColor("#174f77")
RULE = colors.HexColor("#9eaaa6")

styles = getSampleStyleSheet()
name_style = ParagraphStyle(
    "Name",
    parent=styles["Title"],
    fontName="Times-Bold",
    fontSize=23,
    leading=25,
    textColor=INK,
    alignment=TA_CENTER,
    spaceAfter=2,
)
role_style = ParagraphStyle(
    "Role",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=8.6,
    leading=10.5,
    textColor=SOFT,
    alignment=TA_CENTER,
    spaceAfter=4,
)
contact_style = ParagraphStyle(
    "Contact",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=7.5,
    leading=9.4,
    textColor=SOFT,
    alignment=TA_CENTER,
    spaceAfter=6,
)
section_style = ParagraphStyle(
    "Section",
    parent=styles["Heading2"],
    fontName="Helvetica-Bold",
    fontSize=9.2,
    leading=11,
    textColor=INK,
    spaceBefore=4,
    spaceAfter=2,
    uppercase=True,
)
body_style = ParagraphStyle(
    "Body",
    parent=styles["BodyText"],
    fontName="Times-Roman",
    fontSize=8.4,
    leading=10.7,
    textColor=INK,
    spaceAfter=3.2,
)
compact_style = ParagraphStyle(
    "Compact",
    parent=body_style,
    fontSize=7.65,
    leading=9.35,
    spaceAfter=2.6,
)
entry_title_style = ParagraphStyle(
    "EntryTitle",
    parent=body_style,
    fontName="Times-Bold",
    fontSize=8.6,
    leading=10.4,
    spaceAfter=0.5,
)
meta_style = ParagraphStyle(
    "Meta",
    parent=body_style,
    fontName="Helvetica",
    fontSize=7.25,
    leading=9,
    textColor=SOFT,
    spaceAfter=2.4,
)
bullet_style = ParagraphStyle(
    "Bullet",
    parent=compact_style,
    leftIndent=9,
    firstLineIndent=-7,
    bulletIndent=1,
    spaceAfter=1.8,
)


def section(title: str):
    return [
        Paragraph(title.upper(), section_style),
        HRFlowable(width="100%", thickness=0.45, color=RULE, spaceBefore=0, spaceAfter=3.5),
    ]


def link(label: str, href: str) -> str:
    return f'<link href="{escape(href)}" color="#174f77">{escape(label)}</link>'


def publication(number: int, title: str, authors: list[str], record: str, href: str | None = None):
    author_line = ", ".join(
        f"<b>{escape(author)}</b>" if author in {"M.M. Golam Hafiz", "M. M. Golam Hafiz", "M. M. Hafiz"} else escape(author)
        for author in authors
    )
    title_markup = link(title, href) if href else escape(title)
    return Paragraph(
        f"<b>{number}.</b> {author_line}. “{title_markup}.” <i>{escape(record)}</i>",
        compact_style,
    )


def experience(period: str, title: str, organization: str, detail: str):
    data = [
        [Paragraph(escape(period), meta_style), Paragraph(escape(title), entry_title_style)],
        ["", Paragraph(f"<b>{escape(organization)}</b><br/>{escape(detail)}", body_style)],
    ]
    table = Table(data, colWidths=[35 * mm, 147 * mm], hAlign="LEFT")
    table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ("SPAN", (0, 0), (0, 1)),
    ]))
    return table


def page_decor(canvas, doc):
    canvas.saveState()
    canvas.setTitle("M.M. Golam Hafiz - Public Academic CV")
    canvas.setAuthor("M.M. Golam Hafiz")
    canvas.setSubject("Public academic curriculum vitae")
    canvas.setCreator("M.M. Golam Hafiz Academic Portfolio")
    canvas.setKeywords("research assistant, trustworthy AI, medical image analysis, federated learning, academic CV")
    width, height = A4
    if doc.page > 1:
        canvas.setFont("Helvetica-Bold", 7)
        canvas.setFillColor(SOFT)
        canvas.drawString(14 * mm, height - 8 * mm, "M.M. Golam Hafiz · Academic CV")
        canvas.setStrokeColor(RULE)
        canvas.setLineWidth(0.35)
        canvas.line(14 * mm, height - 10 * mm, width - 14 * mm, height - 10 * mm)
    canvas.setFont("Helvetica", 6.8)
    canvas.setFillColor(SOFT)
    page_label = f"Page {doc.page} of 3"
    canvas.drawString(14 * mm, 7 * mm, "Updated December 2026")
    canvas.drawRightString(width - 14 * mm, 7 * mm, page_label)
    canvas.restoreState()


story = [
    Paragraph("M.M. Golam Hafiz", name_style),
    Paragraph("Research Assistant (AI/ML) · Trustworthy AI and Medical Image Analysis", role_style),
    Paragraph(
        "Dhaka, Bangladesh · "
        + link("rafihafiz2016@gmail.com", "mailto:rafihafiz2016@gmail.com")
        + " · "
        + link("GitHub", "https://github.com/rafa404")
        + " · "
        + link("LinkedIn", "https://linkedin.com/in/hafizrafi")
        + " · "
        + link("Google Scholar", "https://scholar.google.com/citations?hl=en&user=ia5NgssAAAAJ"),
        contact_style,
    ),
]

story += section("Research Summary")
story.append(Paragraph(
    "Research Assistant at the Advanced Machine Intelligence Research Lab (AMIR Lab), American International University-Bangladesh. My work focuses on trustworthy and reliable AI, medical image analysis, computational pathology, federated and personalized learning, uncertainty quantification, domain generalization, and cross-dataset evaluation. I develop and evaluate learning systems for settings where evidence is uncertain, data are distributed, and performance must be assessed beyond a single development dataset.",
    body_style,
))

story += section("Education")
story.append(experience("2022–2026", "B.Sc. in Computer Science and Engineering", "American International University-Bangladesh", "CGPA: 3.50 / 4.00"))
story.append(Spacer(1, 2))
story.append(experience("2020", "Higher Secondary Certificate, Science", "Hajera Taju Degree College", "GPA: 5.00 / 5.00"))

story += section("Research Interests")
story.append(Paragraph(
    "Trustworthy and Reliable AI · Medical Image Analysis · Computer Vision · Computational Pathology · Federated and Personalized Learning · Uncertainty Quantification · Calibration and Selective Prediction · Domain Generalization · Cross-Dataset Robustness · Physics-Aware Machine Learning · Generative and Diffusion-Based Modeling · Graph-Based and Structured Learning · Biological Foundation Models",
    compact_style,
))

story += section("Published Journal Articles")
story.append(publication(1,
    "Swin-MSEG-Pro: Uncertainty-aware boundary-focused swin transformer with deep supervision for reliable gastrointestinal polyp segmentation",
    ["Muhammad Muhtasim Shahriar", "M.M. Golam Hafiz", "M.F. Mridha", "Md. Rakibul Islam"],
    "Array, 32, 101265, 2026. DOI: 10.1016/j.array.2026.101265",
    "https://doi.org/10.1016/j.array.2026.101265",
))
story.append(publication(2,
    "FedPAXA-Net: Prototype-aligned personalized federated learning for multi-client gastrointestinal endoscopy image classification",
    ["Muhammad Muhtasim Shahriar", "M. M. Golam Hafiz", "Md. Rakibul Islam", "M. F. Mridha"],
    "Intelligence-Based Medicine, 16, 100472, 2026. DOI: 10.1016/j.ibmed.2026.100472",
    "https://doi.org/10.1016/j.ibmed.2026.100472",
))

story += section("Published Conference Papers")
story.append(publication(1,
    "Federated Deep Learning with Client Communication Graphs for Osteosarcoma Histopathology Image Classification",
    ["M. M. Golam Hafiz", "Muhammad Muhtasim Shahriar", "Md. Kishor Morol", "Sadek Al Prince", "Safia Akter Simi", "Dip Nandi", "Md. Abdullah Al Jubair"],
    "28th International Conference on Pattern Recognition (ICPR 2026), LNCS 16823, pp. 155–169. DOI: 10.1007/978-3-032-31920-3_11",
    "https://doi.org/10.1007/978-3-032-31920-3_11",
))
story.append(publication(2,
    "Comparative Analysis of Deep Learning Architectures for Brain Tumor Classification Using MRI Images",
    ["Muhammad Muhtasim Shahriar", "M. M. Golam Hafiz", "Riadul Islam Rabbi", "Tze Hui Liew", "Fatema Mostafa Tarin", "Ekramul Haque Tusher"],
    "8th International Conference on New Media Studies (CONMEDIA 2025), pp. 35–40. DOI: 10.1109/CONMEDIA67140.2025.11290384",
    "https://doi.org/10.1109/CONMEDIA67140.2025.11290384",
))

story.append(PageBreak())
story += section("Accepted / In-Press Conference Papers")
story.append(publication(1,
    "End-to-End Deep Learning Framework for Kidney MRI Segmentation and Explainable CKD Detection Using Transfer Learning",
    ["Md. Owafeeuzzaman Patwary", "Apurbo Biswas", "Muhammad Muhtasim Shahriar", "M. M. Golam Hafiz", "Morzia Momo", "Kazi Tanvir", "Md. Reazul Islam", "Dipta Gomes"],
    "ECCT 2026. In press",
))
story.append(publication(2,
    "GesturePolypSeg: An HCI Interface for Explainable and Uncertainty-Aware Binary Polyp Segmentation",
    ["M. M. Hafiz", "Md. Ashikur Rahman Shakib", "Md. Maruf Hossain", "Muntasir Mehrab", "Md. Arafat Rahaman Sifat", "Abdus Salam"],
    "International Conference on Computing Advancements (ICCA 2026). In press",
))
story.append(publication(3,
    "Comparative Evaluation of CNN, Hybrid, and Transformer Architectures for Nuclei Segmentation in Histopathology",
    ["A. K. M. Shahriar Emtiaz", "M. M. Golam Hafiz", "Mamun Mahmud", "Muhammad Muhtasim Shahriar", "Md. Kishor Morol"],
    "IEEE BECITHCON 2026. In press",
))
story.append(publication(4,
    "Privacy-Aware Federated Benchmarking and Explainability for Multi-Class Histopathology Image Classification",
    ["Muhammad Muhtasim Shahriar", "Mamun Mahmud", "M. M. Golam Hafiz", "Dipta Justin Gomes", "Md. Mohammad Ali Moni"],
    "Digital Image Computing: Techniques and Applications (DICTA 2026). In press",
))

story += section("Submitted Journal Manuscripts")
story.append(publication(1,
    "FedHisto-PAST: Parameter-Efficient Stain-Aware Federated Learning for Cross-Site Lung Histopathology Classification",
    ["Muhammad Muhtasim Shahriar", "M. M. Golam Hafiz", "Saad Aloteibi", "Mohammad Ali Moni"],
    "Engineering Applications of Artificial Intelligence. Submitted. Public preprint: arXiv:2609.31150",
    "https://arxiv.org/abs/2609.31150",
))
story.append(publication(2,
    "Controlled Decomposition of VSS Depth and Residual Vision Mamba Refinement for Efficient Medical Image Segmentation",
    ["M.M. Golam Hafiz", "Mahmud Al Ashiq", "Pranto Biswas", "Md. Rakibul Islam", "M. F. Mridha"],
    "Array (Elsevier). Submitted",
))

story += section("Manuscripts Under Review")
story.append(publication(1,
    "DiffBiz-Guard: Inference-Time Numerical Business-Rule Guidance for Auditable Synthetic Tabular Data Release",
    ["M.M. Golam Hafiz", "Safia Akter Simi", "Md. Rakibul Islam", "M. F. Mridha"],
    "Machine Learning with Applications. Under review",
))
story.append(publication(2,
    "Reliable Prerequisite-Aware Learning Path Recommendation under Uncertain Knowledge Structures: Long-Horizon Evaluation and Cross-Dataset Validation",
    ["M.M. Golam Hafiz", "A. K. M. Shahriar Emtiaz", "Safia Akter Simi", "Md. Rakibul Islam", "M. F. Mridha"],
    "Computers & Education: Artificial Intelligence. Under review. Public preprint: arXiv:2611.09345",
    "https://arxiv.org/abs/2611.09345",
))
story.append(publication(3,
    "DiffusionRef-IMU: Guide-Anchored Residual Diffusion for Cross-Location Inertial Measurement Unit Translation",
    ["M.M. Golam Hafiz", "Safia Akter Simi", "Md. Rakibul Islam", "M. F. Mridha"],
    "Results in Engineering. Under review. Public preprint: arXiv:2611.09323",
    "https://arxiv.org/abs/2611.09323",
))
story.append(publication(4,
    "Learning When to Verify: Verification-Gain Routing for Compute-Budgeted Cross-Architecture Polyp Segmentation under Domain Shift",
    ["M.M. Golam Hafiz", "Safia Akter Simi", "M. F. Mridha"],
    "Transactions on Machine Learning Research. Under review. Public OpenReview record",
    "https://openreview.net/forum?id=ZVPqkmgsas",
))

story += section("Manuscripts in Preparation")
story.append(publication(1,
    "Separating Voxel Ranking and Predicted Volume in Multigrid Liver CT Segmentation",
    ["M.M. Golam Hafiz", "M. F. Mridha"],
    "Manuscript in preparation",
))
story.append(publication(2,
    "FedRASP: Reconstruction-Quality-Guided Stain Perturbation and Robust Paired Learning for Federated Colorectal Histopathology Classification",
    ["Badhon Kumar Biswas", "M.M. Golam Hafiz", "M. F. Mridha"],
    "Manuscript in preparation",
))

story += section("Ongoing Research")
story.append(publication(1,
    "Beyond Confidence: Gene-Level Omission-Aware Reliability Estimation for Cancer Drug Perturbation Prediction with CellGemma",
    ["Safia Akter Simi", "M.M. Golam Hafiz", "M. F. Mridha"],
    "Research ongoing",
))

story.append(PageBreak())
story += section("Research Experience")
story.append(experience(
    "Feb 2026–Present",
    "Research Assistant (AI/ML)",
    "Advanced Machine Intelligence Research Lab (AMIR Lab)",
    "American International University-Bangladesh. Research Supervisor: Prof. Dr. Muhammad Firoz Mridha. Research in trustworthy AI, medical image analysis, personalized federated learning, uncertainty-aware verification, domain generalization, diffusion modelling, and reproducible evaluation.",
))

story += section("Current Research Directions")
for title, text in [
    ("HepaGuard-X", "Voxel ranking, predicted volume, and reliable cross-dataset evaluation for multigrid volumetric liver CT segmentation."),
    ("FedRASP", "Reconstruction-quality-guided stain perturbation and robust paired learning for federated colorectal histopathology classification."),
    ("CellGemma", "Gene-level omission-aware reliability estimation for cancer drug perturbation prediction with single-cell foundation models."),
]:
    story.append(Paragraph(f"<b>{escape(title)}.</b> {escape(text)}", compact_style))

story += section("Technical Skills")
skills = [
    ("Programming & frameworks", "Python, PyTorch, TensorFlow, Keras, Hugging Face Transformers, Scikit-learn, OpenCV"),
    ("Medical imaging", "Image classification and segmentation, U-Net architectures, Vision Transformers, transfer learning, volumetric CT analysis"),
    ("Federated & graph learning", "FedAvg, personalized federated learning, GraphSAGE, topology-aware aggregation, prototype-guided personalization"),
    ("Reliability & evaluation", "Uncertainty quantification, calibration, selective prediction, ablation studies, cross-dataset validation, paired statistical testing, explainability"),
    ("Generative & structured modelling", "Diffusion models, conditional diffusion, flow matching, structured learning, synthetic tabular data generation"),
    ("Research tooling", "LaTeX, Git, Jupyter, experiment tracking, reproducibility documentation, scientific visualization"),
]
for label, detail in skills:
    story.append(Paragraph(f"<b>{escape(label)}:</b> {escape(detail)}", compact_style))

story += section("Professional Experience")
story.append(experience(
    "Mar–Jun 2026",
    "Full Stack Web Developer",
    "Agni Systems PLC",
    "Built and maintained production website features using PHP, HTML, CSS, JavaScript, and Bootstrap.",
))
story.append(Spacer(1, 2))
story.append(experience(
    "Sep 2024–Jan 2025",
    "AI Trainer / AI Response Evaluator",
    "Outlier AI",
    "Evaluated model responses for correctness, completeness, groundedness, reasoning quality, and instruction following.",
))

story += section("Academic Recognition")
story.append(Paragraph(
    "<b>CONMEDIA 2025 Presenter.</b> Presented “Comparative Analysis of Deep Learning Architectures for Brain Tumor Classification Using MRI Images” at the 8th International Conference on New Media Studies, 14–17 October 2025.",
    compact_style,
))
story.append(Paragraph(
    "<b>AMIR Lab Research Experience Certificate.</b> Signed recognition of research responsibilities consistent with a Research Assistant appointment, issued by Prof. Dr. Muhammad Firoz Mridha on 1 December 2026.",
    compact_style,
))

story += section("References")
references = [
    [Paragraph("<b>Prof. Dr. Muhammad Firoz Mridha</b><br/>Professor & Head, Undergraduate Program<br/>Department of Computer Science, AIUB<br/><link href='mailto:firoz.mridha@aiub.edu' color='#174f77'>firoz.mridha@aiub.edu</link>", compact_style),
     Paragraph("<b>Dr. Abdus Salam</b><br/>Associate Professor<br/>Department of Computer Science, AIUB<br/><link href='mailto:abdus.salam@aiub.edu' color='#174f77'>abdus.salam@aiub.edu</link>", compact_style),
     Paragraph("<b>Dipta Justin Gomes</b><br/>Assistant Professor<br/>Department of Computer Science, AIUB<br/><link href='mailto:diptagomes@aiub.edu' color='#174f77'>diptagomes@aiub.edu</link>", compact_style)],
]
reference_table = Table(references, colWidths=[61 * mm, 61 * mm, 60 * mm], hAlign="LEFT")
reference_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
    ("TOPPADDING", (0, 0), (-1, -1), 0),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
]))
story.append(reference_table)


OUTPUT.parent.mkdir(parents=True, exist_ok=True)
doc = SimpleDocTemplate(
    str(OUTPUT),
    pagesize=A4,
    leftMargin=14 * mm,
    rightMargin=14 * mm,
    topMargin=13 * mm,
    bottomMargin=12 * mm,
    title="M.M. Golam Hafiz - Public Academic CV",
    author="M.M. Golam Hafiz",
    subject="Public academic curriculum vitae",
    creator="M.M. Golam Hafiz Academic Portfolio",
)
doc.build(story, onFirstPage=page_decor, onLaterPages=page_decor)
print(OUTPUT)
