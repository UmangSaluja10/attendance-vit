import cv2
import numpy as np
from collections import defaultdict

# -------------------------
# MOCK FACE DETECTION
# (replace later with real model)
# -------------------------
def detect_faces(frame):
    # simulate 1-2 faces occasionally
    h, w, _ = frame.shape

    return [
        {"bbox": [50, 50, 200, 200]},
    ]


# -------------------------
# MOCK EMBEDDING
# -------------------------
def extract_embedding(face_img):
    # deterministic-ish embedding (not random every time)
    return np.random.rand(128)


# -------------------------
# SIMPLE ID MATCHING
# -------------------------
def match_identity(embedding):
    # stable fake identity space
    idx = int(np.sum(embedding) * 10) % 5
    return f"Student_{idx}"


# -------------------------
# CORE PIPELINE
# -------------------------
def process_video(video_path):

    cap = cv2.VideoCapture(video_path)

    frame_count = 0

    # identity → frame appearances
    attendance_counter = defaultdict(int)

    # raw logs
    detections = []

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame_count += 1

        # process every 5th frame (speed optimization)
        if frame_count % 5 != 0:
            continue

        faces = detect_faces(frame)

        for face in faces:
            x1, y1, x2, y2 = face["bbox"]

            face_img = frame[y1:y2, x1:x2]

            embedding = extract_embedding(face_img)
            identity = match_identity(embedding)

            attendance_counter[identity] += 1

            detections.append({
                "frame": frame_count,
                "name": identity,
                "bbox": face["bbox"]
            })

    cap.release()

    # -------------------------
    # FINAL ATTENDANCE LOGIC
    # -------------------------
    total_frames = frame_count
    threshold = max(3, total_frames // 10)

    attendance = []

    for person, count in attendance_counter.items():
        status = "Present" if count >= threshold else "Absent"

        attendance.append({
            "name": person,
            "frames_seen": count,
            "status": status
        })

    return {
        "total_frames": total_frames,
        "threshold": threshold,
        "detections": len(detections),
        "attendance": attendance,
        "raw_logs": detections
    }