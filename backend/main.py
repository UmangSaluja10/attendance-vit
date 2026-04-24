from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@app.get("/")
def home():
    return {"status": "Backend running"}


# ---------------- ENROLL ----------------
@app.post("/enroll")
async def enroll(
    name: str = Form(...),
    file: UploadFile = File(...)
):
    try:
        file_path = os.path.join(UPLOAD_DIR, f"{name}.jpg")

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        print("Saved:", file_path)

        return {
            "success": True,
            "message": f"{name} enrolled successfully"
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }


# ---------------- VIDEO (placeholder) ----------------
@app.post("/process-video")
async def process_video(file: UploadFile = File(...)):
    try:
        file_path = os.path.join(UPLOAD_DIR, file.filename)

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        return {
            "success": True,
            "message": "Video received",
            "result": []
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }